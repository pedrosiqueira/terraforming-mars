#!/usr/bin/env python3
"""Converte banners .jpg/.jpeg em imgs/banner/ para WebP 7:4 (630x360).

Processo automático (padrão sem argumentos):
  1. Procura todos os .jpg/.jpeg em imgs/banner/ (ignora 'id.jpg').
  2. Faz recorte central exato na proporção 7:4 (51,1 x 29,2 mm) e
     redimensiona para 630x360 px (~313 DPI) em WebP otimizado (q=82).
  3. Valida o .webp gerado e remove o .jpg original e eventuais banners
     antigos do mesmo id com outra extensão (.png, .svg, .gif etc.).
  4. Atualiza a coluna Status em prompts_banners_projetos.md (se existir).
  5. Roda gerar_cartas.py para regenerar dados.js.

Uso (PowerShell):
  py converter_banners.py                     # converte tudo em imgs/banner/
  py converter_banners.py --dry-run           # só mostra o que faria
  py converter_banners.py pasta_downloads     # importa .jpg/.jpeg de outra pasta
  py converter_banners.py --manter-originais  # não apaga os .jpg originais
"""
import argparse
import re
import subprocess
import sys
from pathlib import Path

try:
    from PIL import Image, ImageOps
except ImportError:
    sys.exit("Erro: Pillow não encontrado. Instale com: pip install pillow")

AQUI = Path(__file__).resolve().parent
PASTA_BANNER = AQUI / "imgs" / "banner"
ARQ_PROMPTS_MD = AQUI / "prompts_banners_projetos.md"
SCRIPT_CARTAS = AQUI / "gerar_cartas.py"

LARGURA_ALVO = 630
ALTURA_ALVO = 360
PROPORCAO_ALVO = LARGURA_ALVO / ALTURA_ALVO  # 7/4 = 1.75
QUALIDADE_PADRAO = 82
EXTENSOES_ORIGEM = {".jpg", ".jpeg"}
EXTENSOES_BANNER = (".png", ".jpg", ".jpeg", ".webp", ".svg", ".gif")


def recortar_proporcao(im, proporcao=PROPORCAO_ALVO, alinhar="centro"):
    """Recorta a imagem para a proporção exata sem distorcer."""
    w, h = im.size
    atual = w / h
    if atual > proporcao + 1e-4:
        cw = int(round(h * proporcao))
        if alinhar == "esquerda":
            esq = 0
        elif alinhar == "direita":
            esq = w - cw
        else:
            esq = (w - cw) // 2
        return im.crop((esq, 0, esq + cw, h))
    if atual < proporcao - 1e-4:
        ch = int(round(w / proporcao))
        topo = (h - ch) // 2
        return im.crop((0, topo, w, topo + ch))
    return im


def converter_um(origem, destino, largura, altura, qualidade, alinhar):
    """Converte uma imagem para WebP otimizado e valida o arquivo final."""
    with Image.open(origem) as raw:
        im = ImageOps.exif_transpose(raw).convert("RGB")
        w_orig, h_orig = im.size

    recortada = recortar_proporcao(im, largura / altura, alinhar)
    final = recortada.resize((largura, altura), Image.Resampling.LANCZOS)
    destino.parent.mkdir(parents=True, exist_ok=True)
    final.save(destino, "WEBP", quality=qualidade, method=6)

    with Image.open(destino) as chk:
        if chk.size != (largura, altura):
            raise RuntimeError(f"Tamanho inesperado ao validar {destino.name}: {chk.size}")
    tam_final = destino.stat().st_size
    if tam_final <= 0:
        raise RuntimeError(f"Arquivo gerado vazio: {destino.name}")
    return w_orig, h_orig, tam_final


def atualizar_markdown(ids_convertidos):
    """Marca os IDs convertidos como Pronta na tabela-índice do .md."""
    if not ARQ_PROMPTS_MD.is_file() or not ids_convertidos:
        return 0
    texto = ARQ_PROMPTS_MD.read_text(encoding="utf-8")
    atualizados = 0
    for cid in ids_convertidos:
        novo, n = re.subn(
            rf"^(\| `{re.escape(cid)}` \|[^|\n]+\|[^|\n]+\|[^|\n]+\|[^|\n]+\|[^|\n]+\| )[^|\n]+( \|)$",
            rf"\1**Pronta** (`{cid}.webp`)\2",
            texto,
            count=1,
            flags=re.M,
        )
        if n:
            texto = novo
            atualizados += 1
    if atualizados:
        ARQ_PROMPTS_MD.write_text(texto, encoding="utf-8")
    return atualizados


def formatar_tamanho(n_bytes):
    """Formata tamanho em KB ou MB para exibição."""
    if n_bytes >= 1024 * 1024:
        return f"{n_bytes / (1024 * 1024):.2f} MB"
    return f"{n_bytes / 1024:.1f} KB"


def parse_args():
    """Configura argumentos de linha de comando."""
    p = argparse.ArgumentParser(
        description="Converte banners .jpg/.jpeg para WebP 7:4 (630x360) e atualiza dados.js."
    )
    p.add_argument(
        "origem",
        nargs="?",
        default=str(PASTA_BANNER),
        help="Pasta onde estão os .jpg/.jpeg (padrão: imgs/banner/).",
    )
    p.add_argument("--qualidade", type=int, default=QUALIDADE_PADRAO, help="Qualidade WebP (padrão: 82).")
    p.add_argument(
        "--alinhar",
        choices=("centro", "esquerda", "direita"),
        default="centro",
        help="Alinhamento horizontal do recorte 7:4 (padrão: centro).",
    )
    p.add_argument(
        "--manter-originais",
        action="store_true",
        help="Mantém os arquivos .jpg/.jpeg originais (não apaga após converter).",
    )
    p.add_argument("--sem-md", action="store_true", help="Não atualiza prompts_banners_projetos.md.")
    p.add_argument("--sem-dados", action="store_true", help="Não executa gerar_cartas.py ao final.")
    p.add_argument("--dry-run", action="store_true", help="Apenas lista o que seria convertido, sem alterar nada.")
    return p.parse_args()


def main():
    args = parse_args()
    pasta_origem = Path(args.origem)
    if not pasta_origem.is_absolute():
        pasta_origem = AQUI / pasta_origem
    if not pasta_origem.is_dir():
        sys.exit(f"Erro: pasta não encontrada: {pasta_origem}")

    em_pasta_banner = pasta_origem.resolve() == PASTA_BANNER.resolve()
    arquivos = sorted(
        p
        for p in pasta_origem.iterdir()
        if p.is_file() and p.suffix.lower() in EXTENSOES_ORIGEM and p.stem.lower() != "id"
    )

    if not arquivos:
        print(f"Nenhum arquivo .jpg/.jpeg encontrado em {pasta_origem}.")
        return

    print(
        f"Encontrados {len(arquivos)} arquivo(s) em {pasta_origem.name}/ "
        f"-> {LARGURA_ALVO}x{ALTURA_ALVO} WebP (q={args.qualidade}, recorte={args.alinhar})"
    )

    if args.dry_run:
        total = 0
        for p in arquivos:
            sz = p.stat().st_size
            total += sz
            extras = [
                f"{p.stem}{ext}"
                for ext in EXTENSOES_BANNER
                if ext != ".webp" and (PASTA_BANNER / f"{p.stem}{ext}").is_file()
            ]
            aviso = f"  [removeria: {', '.join(extras)}]" if extras and not args.manter_originais else ""
            print(f"  [dry-run] {p.name:12s} ({formatar_tamanho(sz):>8s}) -> imgs/banner/{p.stem}.webp{aviso}")
        print(f"Total de origem: {formatar_tamanho(total)} (nenhum arquivo alterado).")
        return

    total_antes = 0
    total_depois = 0
    convertidos = []
    antigos_removidos = []
    erros = 0

    for p in arquivos:
        cid = p.stem
        destino = PASTA_BANNER / f"{cid}.webp"
        sz_antes = p.stat().st_size
        try:
            w, h, sz_depois = converter_um(
                p, destino, LARGURA_ALVO, ALTURA_ALVO, args.qualidade, args.alinhar
            )
        except Exception as e:
            print(f"  ERRO em {p.name}: {e}")
            erros += 1
            continue

        total_antes += sz_antes
        total_depois += sz_depois
        convertidos.append(cid)

        # Remove versões antigas em imgs/banner/ com outra extensão (.png, .svg, etc.)
        for ext in EXTENSOES_BANNER:
            cand = PASTA_BANNER / f"{cid}{ext}"
            if cand == destino or not cand.is_file():
                continue
            if cand.resolve() == p.resolve() and args.manter_originais:
                continue
            cand.unlink()
            if cand.resolve() != p.resolve():
                antigos_removidos.append(cand.name)

        # Se veio de outra pasta e o usuário não pediu para manter, apaga o .jpg de origem
        if not em_pasta_banner and not args.manter_originais and p.is_file():
            p.unlink()

        economia = (1 - sz_depois / sz_antes) * 100 if sz_antes else 0.0
        print(
            f"  {p.name:12s} ({w}x{h}, {formatar_tamanho(sz_antes):>8s}) "
            f"-> {destino.name:12s} ({formatar_tamanho(sz_depois):>7s} | -{economia:.1f}%)"
        )

    if convertidos:
        red = (1 - total_depois / total_antes) * 100 if total_antes else 0.0
        print(
            f"\nResumo: {len(convertidos)} convertido(s) | "
            f"{formatar_tamanho(total_antes)} -> {formatar_tamanho(total_depois)} (-{red:.1f}%)"
        )
        if antigos_removidos:
            print(f"Antigos removidos ({len(antigos_removidos)}): {', '.join(antigos_removidos)}")

        if not args.sem_md:
            n_md = atualizar_markdown(convertidos)
            if n_md:
                print(f"Status atualizados em {ARQ_PROMPTS_MD.name}: {n_md}")

        if not args.sem_dados and SCRIPT_CARTAS.is_file():
            print("Atualizando dados.js...")
            proc = subprocess.run([sys.executable, str(SCRIPT_CARTAS)], check=False)
            if proc.returncode != 0:
                print(f"Aviso: {SCRIPT_CARTAS.name} saiu com código {proc.returncode}.")

    if erros:
        sys.exit(1)


if __name__ == "__main__":
    main()
