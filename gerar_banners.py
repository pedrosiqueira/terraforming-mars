#!/usr/bin/env python3
"""Gera banners em pixel art via CLI `gemini-api` e converte para a grade nativa.

Lê um catálogo JSON (padrão: prompts_corporacoes.json), chama
`gemini-api image` passando a imagem-âncora como referência de estilo, extrai a
grade nativa de pixels (ex.: 150x200) sem antiserrilhado, quantiza a paleta em
PNG indexado (mode='P') e atualiza `dados.js` via `gerar_cartas.py`.

Exemplos (PowerShell):
  py gerar_banners.py --dry-run                       # estima custo e valida sem gastar
  py gerar_banners.py --ids K11,K12                   # testa 2 cartas
  py gerar_banners.py --ids K11..K20 --paralelo 3     # gera um lote em paralelo
  py gerar_banners.py --ids K23 --forcar              # refaz uma carta específica
  py gerar_banners.py --reprocessar --escala 6        # reprocessa brutos offline (grátis)
  py gerar_banners.py --prancha previa_corps.png      # só monta a prancha de revisão

Dependências: Pillow (`pip install pillow`) e CLI `gemini-api` configurada
(`gemini-api configure` ou variável `GEMINI_API_KEY`).
"""
import argparse
import concurrent.futures
import json
import math
import os
import re
import shutil
import subprocess
import sys
import tempfile
import time
from pathlib import Path

from PIL import Image, ImageDraw

AQUI = Path(__file__).resolve().parent
PASTA_BANNER = AQUI / "imgs" / "banner"
PASTA_BRUTOS_PADRAO = AQUI / "banners_brutos"
CUSTO_EST_1K = 0.036  # ~US$ 0,0336 saída 1K + ~US$ 0,002 input (gemini-nano-banana-2.1 Standard)


def localizar_cli(caminho_cli=None):
    """Encontra `gemini-api` no PATH ou no diretório padrão de instalação do Windows."""
    if caminho_cli:
        p = Path(caminho_cli)
        if p.is_file():
            return str(p)
        sys.exit(f"Erro: executável informado não encontrado: {caminho_cli}")
    encontrado = shutil.which("gemini-api")
    if encontrado:
        return encontrado
    local_app = os.environ.get("LOCALAPPDATA")
    if local_app:
        candidato = Path(local_app) / "Programs" / "gemini-api" / "gemini-api.exe"
        if candidato.is_file():
            return str(candidato)
    return None


def expandir_ids(expr, ids_disponiveis):
    """Interpreta filtros como 'K11,K12,K15..K20' preservando a ordem do catálogo."""
    alvo = set()
    for parte in expr.split(","):
        parte = parte.strip()
        if not parte:
            continue
        m = re.match(r"^([A-Za-z]*)(\d+)\.\.([A-Za-z]*)(\d+)$", parte)
        if m:
            pref1, n1, pref2, n2 = m.groups()
            if pref2 and pref2.upper() != pref1.upper():
                sys.exit(f"Erro: intervalo inválido '{parte}' (prefixos diferentes).")
            larg = max(len(n1), len(n2))
            inicio, fim = int(n1), int(n2)
            passo = 1 if fim >= inicio else -1
            for n in range(inicio, fim + passo, passo):
                alvo.add(f"{pref1}{n:0{larg}d}".upper())
        else:
            alvo.add(parte.upper())
    return [i for i in ids_disponiveis if i.upper() in alvo]


def montar_prompt(cfg, carta):
    """Combina estilo base, briefing específico da carta e restrições."""
    titulo_en = carta.get("titulo_en") or carta.get("titulo", "")
    titulo_pt = carta.get("titulo", "")
    nome = f'"{titulo_en}" / "{titulo_pt}"' if titulo_pt and titulo_pt != titulo_en else f'"{titulo_en}"'
    return (
        f"{cfg['estilo_base']}\n\n"
        f"BRIEF — Corporation {carta['id']}: {nome} (Terraforming Mars custom card art).\n\n"
        f"PALETTE:\n- {carta['paleta']}\n\n"
        f"COMPOSITION & EMBLEM:\n- {carta['emblema']}\n\n"
        f"BACKDROP:\n- {carta['fundo']}\n\n"
        f"{cfg['restricoes']}\n"
    )


def dist_redmean(c1, c2):
    """Distância perceptual aproximada entre duas cores RGB."""
    rm = (c1[0] + c2[0]) * 0.5
    dr, dg, db = c1[0] - c2[0], c1[1] - c2[1], c1[2] - c2[2]
    return math.sqrt((2 + rm / 256) * dr * dr + 4 * dg * dg + (2 + (255 - rm) / 256) * db * db) * 0.5


def quantizar_paleta(im_rgb, cores_iniciais=96, distancia_fusao=21.0, cores_max=64):
    """Quantiza em PNG indexado (mode='P') sem dithering e funde tons quase idênticos."""
    q = im_rgb.quantize(colors=cores_iniciais, method=Image.Quantize.FASTOCTREE, dither=Image.Dither.NONE)
    pal = q.getpalette()
    hist = q.histogram()
    entradas = sorted(
        [
            (cnt, i, (pal[i * 3], pal[i * 3 + 1], pal[i * 3 + 2]))
            for i, cnt in enumerate(hist)
            if cnt > 0 and i * 3 + 2 < len(pal)
        ],
        reverse=True,
    )
    mantidas = []
    mapa = [0] * 256
    for _, idx_ant, rgb in entradas:
        melhor_j, melhor_d = -1, 1e9
        for j, krgb in mantidas:
            d = dist_redmean(rgb, krgb)
            if d < melhor_d:
                melhor_d, melhor_j = d, j
        if melhor_j >= 0 and (melhor_d < distancia_fusao or len(mantidas) >= cores_max):
            mapa[idx_ant] = melhor_j
        else:
            mapa[idx_ant] = len(mantidas)
            mantidas.append((len(mantidas), rgb))

    saida = q.point(mapa, mode="P")
    nova_pal = []
    for _, rgb in mantidas:
        nova_pal.extend(rgb)
    saida.putpalette(nova_pal)
    return saida, len(mantidas)


def detectar_fase(energia, passo):
    """Encontra o deslocamento em [0, passo) que maximiza bordas alinhadas à grade."""
    melhor_o, melhor_s = 0, -1
    for o in range(passo):
        inicio = o if o > 0 else passo
        s = sum(energia[i - 1] for i in range(inicio, len(energia) + 1, passo))
        if s > melhor_s:
            melhor_s, melhor_o = s, o
    return melhor_o


def extrair_grade_nativa(im_rgb, nw, nh, limiar_borda=24):
    """Reduz imagem ampliada (ex.: 896x1200) para a grade nativa (ex.: 150x200) sem borrar bordas.

    - Detecta o passo inteiro (~6 px para 896x1200 -> 150x200) e a fase das bordas.
    - Em células planas, faz média do miolo 2x2 (elimina ruído residual).
    - Em células com transição forte (bordas/xadrez), escolhe o pixel de menor gradiente local.
    """
    w, h = im_rgb.size
    if (w, h) == (nw, nh):
        return im_rgb.copy()

    passo_x = max(1, round(w / nw))
    passo_y = max(1, round(h / nh))
    alvo_w, alvo_h = nw * passo_x, nh * passo_y

    # Caso padrão (ex.: 896x1200 -> 900x1200 com passo 6): replica bordas para completar
    if abs(w - alvo_w) <= passo_x * 2 and abs(h - alvo_h) <= passo_y * 2 and passo_x >= 3 and passo_y >= 3:
        g = im_rgb.convert("L")
        gp = g.load()
        ex = [sum(abs(gp[x, y] - gp[x - 1, y]) for y in range(0, h, 2)) for x in range(1, w)]
        ey = [sum(abs(gp[x, y] - gp[x, y - 1]) for x in range(0, w, 2)) for y in range(1, h)]
        ox = detectar_fase(ex, passo_x)
        oy = detectar_fase(ey, passo_y)

        # Desloca para que as bordas de célula caiam em múltiplos exatos de passo_x / passo_y
        pad_esq = (passo_x - ox) % passo_x
        if pad_esq > passo_x // 2 and w + pad_esq > alvo_w:
            pad_esq -= passo_x
        pad_topo = (passo_y - oy) % passo_y
        if pad_topo > passo_y // 2 and h + pad_topo > alvo_h:
            pad_topo -= passo_y

        base = Image.new("RGB", (alvo_w, alvo_h))
        # Preenche fundo replicando as bordas da imagem original
        base.paste(im_rgb, (pad_esq, pad_topo))
        if pad_esq > 0:
            col_e = im_rgb.crop((0, 0, 1, h))
            for x in range(pad_esq):
                base.paste(col_e, (x, pad_topo))
        if pad_esq + w < alvo_w:
            col_d = im_rgb.crop((w - 1, 0, w, h))
            for x in range(pad_esq + w, alvo_w):
                base.paste(col_d, (x, pad_topo))
        if pad_topo > 0:
            lin_c = base.crop((0, pad_topo, alvo_w, pad_topo + 1))
            for y in range(pad_topo):
                base.paste(lin_c, (0, y))
        if pad_topo + h < alvo_h:
            lin_b = base.crop((0, pad_topo + h - 1, alvo_w, pad_topo + h))
            for y in range(pad_topo + h, alvo_h):
                base.paste(lin_b, (0, y))

        p = base.load()
        pequena = Image.new("RGB", (nw, nh))
        sp = pequena.load()
        dx_a, dx_b = (passo_x - 1) // 2, passo_x // 2
        dy_a, dy_b = (passo_y - 1) // 2, passo_y // 2
        dxs = (dx_a, dx_b) if dx_a != dx_b else (dx_a,)
        dys = (dy_a, dy_b) if dy_a != dy_b else (dy_a,)

        for gy in range(nh):
            y0 = gy * passo_y
            for gx in range(nw):
                x0 = gx * passo_x
                pts = [p[x0 + dx, y0 + dy] for dy in dys for dx in dxs]
                amp = max(max(c[k] for c in pts) - min(c[k] for c in pts) for k in range(3))
                if amp <= limiar_borda or len(pts) == 1:
                    n = len(pts)
                    sp[gx, gy] = (
                        (sum(c[0] for c in pts) + n // 2) // n,
                        (sum(c[1] for c in pts) + n // 2) // n,
                        (sum(c[2] for c in pts) + n // 2) // n,
                    )
                else:
                    melhor_c, melhor_g = pts[0], 1e9
                    for dy in dys:
                        yy = y0 + dy
                        y_up, y_dn = max(0, yy - 1), min(alvo_h - 1, yy + 1)
                        for dx in dxs:
                            xx = x0 + dx
                            x_l, x_r = max(0, xx - 1), min(alvo_w - 1, xx + 1)
                            c = p[xx, yy]
                            g_loc = sum(
                                abs(c[k] - p[nx, ny][k])
                                for nx, ny in ((x_l, yy), (x_r, yy), (xx, y_up), (xx, y_dn))
                                for k in range(3)
                            )
                            if g_loc < melhor_g:
                                melhor_g, melhor_c = g_loc, c
                    sp[gx, gy] = melhor_c
        return pequena

    # Fallback para resoluções não-múltiplas (amostragem central nearest)
    return im_rgb.resize((nw, nh), Image.Resampling.NEAREST)


def processar_banner(caminho_origem, caminho_destino, grade, cores_max, distancia_fusao, escala=1):
    """Converte imagem bruta em PNG indexado pixel-puro e retorna (larg, alt, n_cores, bytes)."""
    im = Image.open(caminho_origem).convert("RGB")
    nw, nh = grade
    nativa = extrair_grade_nativa(im, nw, nh)
    quant, n_cores = quantizar_paleta(nativa, cores_iniciais=96, distancia_fusao=distancia_fusao, cores_max=cores_max)
    if escala > 1:
        quant = quant.resize((nw * escala, nh * escala), Image.Resampling.NEAREST)
    caminho_destino.parent.mkdir(parents=True, exist_ok=True)
    quant.save(caminho_destino, "PNG", optimize=True, compress_level=9)
    return quant.size[0], quant.size[1], n_cores, caminho_destino.stat().st_size


def preparar_referencia(caminho_ref, pasta_temp, grade):
    """Se a referência já estiver na grade nativa (ex.: 150x200), amplia 6x nearest
    (896x1200) em arquivo temporário para casar com a escala 1K do Nano Banana 2.1."""
    im = Image.open(caminho_ref).convert("RGB")
    nw, nh = grade
    if im.size == (nw, nh) and (nw, nh) == (150, 200):
        ampliada = im.resize((900, 1200), Image.Resampling.NEAREST).crop((2, 0, 898, 1200))
        dest = Path(pasta_temp) / f"ref_{caminho_ref.stem}_1k.png"
        ampliada.save(dest, "PNG")
        return dest
    return caminho_ref


def gerar_uma(cli, cfg, carta, caminho_ref, args, pasta_brutos):
    """Gera (via CLI `gemini-api image`) e processa o banner de uma carta."""
    cid = carta["id"]
    destino = PASTA_BANNER / f"{cid}.png"
    prompt = montar_prompt(cfg, carta)
    grade = tuple(cfg.get("grade", [150, 200]))
    cores_max = args.cores if args.cores is not None else int(cfg.get("cores_max", 64))
    dist_fusao = args.mesclar if args.mesclar is not None else float(cfg.get("distancia_fusao", 21.0))

    if args.reprocessar:
        bruto = encontrar_bruto(pasta_brutos, cid)
        if not bruto:
            return cid, "pulada", "sem arquivo bruto"
        w, h, nc, sz = processar_banner(bruto, destino, grade, cores_max, dist_fusao, args.escala)
        return cid, "ok", f"{w}x{h} | {nc:2d} cores | {sz / 1024:.1f} KB (reprocessado)"

    with tempfile.TemporaryDirectory(prefix=f"tm_{cid}_") as tmp:
        saida_tmp = Path(tmp) / f"{cid}.png"
        cmd = [
            cli,
            "image",
            "--stdin",
            "--model", args.modelo,
            "--aspect-ratio", args.proporcao or cfg.get("proporcao", "3:4"),
            "--image-size", args.tamanho or cfg.get("tamanho", "1K"),
            "--out", str(saida_tmp),
            "--no-interactive",
        ]
        if caminho_ref is not None:
            cmd.extend(["-i", str(caminho_ref)])
        if args.dry_run:
            cmd.append("--dry-run")

        ultimo_erro = ""
        for tentativa in range(1, args.tentativas + 1):
            proc = subprocess.run(
                cmd,
                input=prompt,
                text=True,
                encoding="utf-8",
                capture_output=True,
            )
            if proc.returncode == 0:
                if args.dry_run:
                    return cid, "dry-run", "ok"
                # `gemini-api image` imprime o caminho final gravado no stdout (pode ajustar extensão)
                linha = proc.stdout.strip().splitlines()[-1].strip() if proc.stdout.strip() else ""
                gerado = Path(linha) if linha and Path(linha).is_file() else None
                if gerado is None:
                    candidatos = sorted(Path(tmp).glob(f"{cid}.*"))
                    gerado = candidatos[0] if candidatos else None
                if gerado is None or not gerado.is_file():
                    return cid, "erro", "CLI retornou 0 mas nenhum arquivo foi gravado."

                if not args.sem_brutos:
                    pasta_brutos.mkdir(parents=True, exist_ok=True)
                    shutil.copyfile(gerado, pasta_brutos / f"{cid}{gerado.suffix.lower()}")

                w, h, nc, sz = processar_banner(gerado, destino, grade, cores_max, dist_fusao, args.escala)
                return cid, "ok", f"{w}x{h} | {nc:2d} cores | {sz / 1024:.1f} KB"

            ultimo_erro = (proc.stderr or proc.stdout).strip().splitlines()[0] if (proc.stderr or proc.stdout).strip() else f"exit {proc.returncode}"
            # Código 2 (validação) e 3 (autenticação) não adianta tentar de novo
            if proc.returncode in (2, 3) or tentativa == args.tentativas:
                return cid, "erro", f"[exit {proc.returncode}] {ultimo_erro}"
            espera = 2.0 * (2 ** (tentativa - 1))
            time.sleep(espera)

        return cid, "erro", ultimo_erro


def encontrar_bruto(pasta_brutos, cid):
    if not pasta_brutos.is_dir():
        return None
    for ext in (".png", ".jpg", ".jpeg", ".webp"):
        p = pasta_brutos / f"{cid}{ext}"
        if p.is_file():
            return p
    return None


def montar_prancha(cfg, caminho_saida, colunas=6):
    """Monta uma grade (contact sheet) com pixel art 2x nearest para revisão rápida."""
    nw, nh = cfg.get("grade", [150, 200])
    fator = 2 if nw <= 200 else 1
    tw, th = nw * fator, nh * fator
    pad, leg = 10, 20

    itens = []
    for carta in cfg["cartas"]:
        p = PASTA_BANNER / f"{carta['id']}.png"
        if p.is_file():
            itens.append((carta["id"], carta.get("titulo", ""), p))
    if not itens:
        print("Aviso: nenhum banner encontrado para montar a prancha.")
        return

    linhas = math.ceil(len(itens) / colunas)
    larg = pad + colunas * (tw + pad)
    alt = pad + linhas * (th + leg + pad)
    prancha = Image.new("RGB", (larg, alt), (28, 31, 36))
    desenho = ImageDraw.Draw(prancha)

    for idx, (cid, titulo, p) in enumerate(itens):
        r, c = divmod(idx, colunas)
        x = pad + c * (tw + pad)
        y = pad + r * (th + leg + pad)
        im = Image.open(p).convert("RGB").resize((tw, th), Image.Resampling.NEAREST)
        prancha.paste(im, (x, y))
        kb = p.stat().st_size / 1024
        rotulo = f"{cid} {titulo[:18]} ({kb:.1f}KB)"
        desenho.text((x + 3, y + th + 4), rotulo, fill=(235, 235, 235))

    caminho_saida = Path(caminho_saida)
    caminho_saida.parent.mkdir(parents=True, exist_ok=True)
    prancha.save(caminho_saida, "PNG", optimize=True)
    print(f"Prancha salva: {caminho_saida} ({len(itens)} cartas, {larg}x{alt})")


def parse_args():
    p = argparse.ArgumentParser(description="Gera e quantiza banners pixel art via CLI `gemini-api`.")
    p.add_argument("--prompts", default=str(AQUI / "prompts_corporacoes.json"), help="JSON com o catálogo de prompts.")
    p.add_argument("--ids", help="Filtra cartas específicas ou intervalos (ex.: K11,K12,K15..K20).")
    p.add_argument("--limite", type=int, help="Limita quantas cartas gerar nesta execução.")
    p.add_argument("--forcar", action="store_true", help="Sobrescreve banners já existentes em imgs/banner/.")
    p.add_argument("--referencia", help="Sobrescreve a imagem-âncora de estilo (use 'nenhuma' para desativar).")
    p.add_argument("--modelo", default="gemini-nano-banana-2.1", help="Modelo de imagem (padrão: gemini-nano-banana-2.1).")
    p.add_argument("--proporcao", help="Aspect ratio (padrão: o do JSON, ex.: 3:4).")
    p.add_argument("--tamanho", help="Resolução na API (padrão: o do JSON, ex.: 1K).")
    p.add_argument("--escala", type=int, default=1, help="Fator inteiro nearest-neighbor final (1 = 150x200 nativo; 6 = 900x1200).")
    p.add_argument("--cores", type=int, help="Máximo de cores na paleta indexada (padrão: do JSON).")
    p.add_argument("--mesclar", type=float, help="Distância perceptual para fundir tons próximos (padrão: do JSON).")
    p.add_argument("--brutos", default=str(PASTA_BRUTOS_PADRAO), help="Pasta para arquivar os PNGs brutos da API.")
    p.add_argument("--sem-brutos", action="store_true", help="Não arquiva os PNGs brutos da API.")
    p.add_argument("--reprocessar", action="store_true", help="Reprocessa apenas os arquivos já salvos em --brutos (offline, sem custo).")
    p.add_argument("--paralelo", type=int, default=1, help="Chamadas simultâneas (padrão: 1; recomendado 2–3 para lotes).")
    p.add_argument("--tentativas", type=int, default=3, help="Tentativas em caso de erro transitório da API.")
    p.add_argument("--cli", help="Caminho explícito para o executável `gemini-api`.")
    p.add_argument("--dry-run", action="store_true", help="Mostra o plano, estima custo e testa o primeiro comando offline sem enviar à API.")
    p.add_argument("--prancha", help="Gera uma imagem-grade (contact sheet) de revisão no caminho indicado.")
    p.add_argument("--so-prancha", action="store_true", help="Apenas gera a prancha das imagens existentes, sem chamar a API.")
    p.add_argument("--sem-dados", action="store_true", help="Não roda `gerar_cartas.py` ao final.")
    return p.parse_args()


def main():
    args = parse_args()
    arq_prompts = Path(args.prompts)
    if not arq_prompts.is_file():
        sys.exit(f"Erro: arquivo de prompts não encontrado: {arq_prompts}")
    cfg = json.loads(arq_prompts.read_text(encoding="utf-8"))
    cartas = cfg.get("cartas", [])
    pasta_brutos = Path(args.brutos)

    if args.so_prancha:
        montar_prancha(cfg, args.prancha or str(AQUI / "banners_brutos" / "previa.png"))
        return

    ids_cat = [c["id"] for c in cartas]
    if args.ids:
        selecionados = set(expandir_ids(args.ids, ids_cat))
        cartas = [c for c in cartas if c["id"] in selecionados]
        if not cartas:
            sys.exit(f"Nenhuma carta do catálogo corresponde a --ids {args.ids}.")

    if not args.forcar and not args.reprocessar:
        pendentes = [c for c in cartas if not (PASTA_BANNER / f"{c['id']}.png").is_file()]
        puladas = len(cartas) - len(pendentes)
        cartas = pendentes
    else:
        puladas = 0

    if args.limite is not None:
        cartas = cartas[: max(0, args.limite)]

    grade = tuple(cfg.get("grade", [150, 200]))
    final_w, final_h = grade[0] * args.escala, grade[1] * args.escala
    print(
        f"Catálogo: {arq_prompts.name} | pendentes: {len(cartas)} (já existentes puladas: {puladas}) | "
        f"saída: {final_w}x{final_h} (grade {grade[0]}x{grade[1]}, escala {args.escala}x)"
    )

    if not cartas:
        print("Nada a fazer.")
        if args.prancha:
            montar_prancha(cfg, args.prancha)
        return

    if not args.reprocessar:
        cli = localizar_cli(args.cli)
        if not cli:
            sys.exit(
                "Erro: `gemini-api` não encontrado no PATH nem em %LOCALAPPDATA%\\Programs\\gemini-api\\gemini-api.exe.\n"
                "Reabra o PowerShell após instalar ou passe --cli <caminho>."
            )
        print(f"CLI: {cli} | modelo: {args.modelo} | custo estimado (Standard 1K): ~US$ {len(cartas) * CUSTO_EST_1K:.2f}")
    else:
        cli = None

    if args.dry_run:
        print("Cartas que seriam geradas:", ", ".join(c["id"] for c in cartas))
        print("Modo --dry-run: validando a primeira carta offline (sem custo)...")
        cartas_exec = cartas[:1]
    else:
        cartas_exec = cartas

    # Prepara imagem de referência (se usada)
    ref_cfg = args.referencia if args.referencia is not None else cfg.get("referencia")
    caminho_ref_orig = None
    if not args.reprocessar and ref_cfg and ref_cfg.lower() != "nenhuma":
        caminho_ref_orig = Path(ref_cfg)
        if not caminho_ref_orig.is_absolute():
            caminho_ref_orig = AQUI / caminho_ref_orig
        if not caminho_ref_orig.is_file():
            sys.exit(f"Erro: imagem de referência não encontrada: {caminho_ref_orig}")

    ok = erros = puladas_rep = 0
    workers = max(1, min(args.paralelo, len(cartas_exec)))

    with tempfile.TemporaryDirectory(prefix="tm_ref_") as tmp_ref:
        caminho_ref = preparar_referencia(caminho_ref_orig, tmp_ref, grade) if caminho_ref_orig else None
        if caminho_ref_orig and caminho_ref != caminho_ref_orig:
            print(f"Referência: {caminho_ref_orig.name} (ampliada p/ 896x1200 temporário para casar com a grade 1K)")
        elif caminho_ref_orig:
            print(f"Referência: {caminho_ref_orig.name}")

        if workers == 1:
            for i, carta in enumerate(cartas_exec, 1):
                cid, status, msg = gerar_uma(cli, cfg, carta, caminho_ref, args, pasta_brutos)
                print(f"[{i:02d}/{len(cartas_exec):02d}] {cid} ({carta.get('titulo', '')}): {status} — {msg}")
                if status in ("ok", "dry-run"):
                    ok += 1
                elif status == "pulada":
                    puladas_rep += 1
                else:
                    erros += 1
                    if "[exit 3]" in msg:
                        print("Interrompido por erro de autenticação. Rode `gemini-api whoami` / `gemini-api configure`.")
                        break
        else:
            with concurrent.futures.ThreadPoolExecutor(max_workers=workers) as pool:
                futuros = {
                    pool.submit(gerar_uma, cli, cfg, carta, caminho_ref, args, pasta_brutos): carta
                    for carta in cartas_exec
                }
                for i, fut in enumerate(concurrent.futures.as_completed(futuros), 1):
                    carta = futuros[fut]
                    cid, status, msg = fut.result()
                    print(f"[{i:02d}/{len(cartas_exec):02d}] {cid} ({carta.get('titulo', '')}): {status} — {msg}")
                    if status in ("ok", "dry-run"):
                        ok += 1
                    elif status == "pulada":
                        puladas_rep += 1
                    else:
                        erros += 1

    print(f"Resumo: {ok} ok, {puladas_rep} puladas, {erros} erro(s).")

    if not args.dry_run and ok > 0 and not args.sem_dados:
        gerar_cartas = AQUI / "gerar_cartas.py"
        if gerar_cartas.is_file():
            print("Atualizando dados.js...")
            subprocess.run([sys.executable, str(gerar_cartas)], check=False)

    if not args.dry_run and args.prancha:
        montar_prancha(cfg, args.prancha)

    if erros:
        sys.exit(1)


if __name__ == "__main__":
    main()
