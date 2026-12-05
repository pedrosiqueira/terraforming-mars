#!/usr/bin/env python3
"""Lê as planilhas de terraforming-mars.ods e gera dados.js para cartas.html.

Uso: py gerar_cartas.py [arquivo.ods] [nome da planilha]
     (padrão: terraforming-mars.ods e todas as abas padrão presentes)

Precisa do odfpy (pip install odfpy). A primeira linha da planilha é o
cabeçalho (nomes das colunas); linhas sem id são ignoradas.

O dados.js tem três constantes:
  CARTAS   – uma entrada por carta (só as colunas preenchidas)
  IMAGENS  – nome do arquivo sem extensão -> caminho em imgs/
             (ícones como "tag-space", "rec-megacredit", "g-mars"...)
  BANNERS  – id da carta -> caminho da arte em imgs/banner/
             (imgs/banner/001.png é a arte da carta 001; "id" é só o
             nome-modelo e é ignorado)
"""
import json
import re
import sys
from pathlib import Path

from odf.opendocument import load
from odf.table import Table, TableRow, TableCell, CoveredTableCell
from odf.text import P

AQUI = Path(__file__).resolve().parent
ENTRADA = Path(sys.argv[1]) if len(sys.argv) > 1 else AQUI / "terraforming-mars.ods"
PLANILHA = sys.argv[2] if len(sys.argv) > 2 else None
PASTA_IMGS = AQUI / "imgs"
SAIDA = AQUI / "dados.js"

# (nome da aba no .ods, categoria em CARTAS, orientação)
PLANILHAS_PADRAO = [
    ("cartas", "projetos", "vertical"),
    ("preludios", "preludios", "horizontal"),
    ("corporacoes", "corporacoes", "horizontal"),
    ("colonias", "colonias", "horizontal"),
    ("eventos_globais", "eventos_globais", "vertical"),
    ("automa_corps", "automa_corps", "horizontal"),
    ("automa_bonus", "automa_bonus", "vertical"),
]

EXTENSOES = {".png", ".svg", ".jpg", ".jpeg", ".webp", ".gif"}
ICONE = re.compile(r"^(?:superscript-)?(?:any-)?((?:rec|prod|tag|tile|par|g|exp)-[a-z0-9-]+)$")
COLUNAS_SEM_TOKENS = {
    "id", "title", "title_en", "subtitle", "subtitle_en",
    "cost", "type", "text", "text_en", "context", "context_en",
    "setup", "setup_en", "phase", "phase_en",
    "categoria", "orientacao",
}
# exp-standard não tem ícone de propósito (carta do jogo base)
SEM_ICONE_OK = {"exp-standard"}

# Usada só se a pasta imgs/ não existir ao lado do script.
IMGS_CONHECIDAS = """
imgs/exp-automa.svg imgs/exp-colonies.svg imgs/exp-corporate.svg imgs/exp-prelude.svg
imgs/exp-prelude2.svg imgs/exp-promo.svg imgs/exp-turmoil.svg imgs/exp-venus.svg
imgs/g-asterisk.svg imgs/g-cathedral.svg imgs/g-chairman.svg imgs/g-colony.svg
imgs/g-delegate.svg imgs/g-fleet.svg imgs/g-influence.svg imgs/g-leader.svg
imgs/g-mars.svg imgs/g-nomads.svg imgs/g-party-greens.svg imgs/g-party-kelvinists.svg
imgs/g-party-mars-first.svg imgs/g-party-reds.svg imgs/g-party-scientists.svg
imgs/g-party-unity.svg imgs/g-tr.svg imgs/g-trade.svg imgs/par-oxygen.svg
imgs/par-temperature.svg imgs/par-venus.svg imgs/prod-heat.svg imgs/prod-megacredit.svg
imgs/prod-plant.svg imgs/prod-power.svg imgs/prod-steel.svg imgs/prod-titanium.svg
imgs/rec-animal.svg imgs/rec-asteroid.svg imgs/rec-camp.svg imgs/rec-card.svg
imgs/rec-director.svg imgs/rec-disease.svg imgs/rec-fighter.svg imgs/rec-floater.svg
imgs/rec-graphene.svg imgs/rec-heat.svg imgs/rec-hydroelectric.svg imgs/rec-megacredit.svg
imgs/rec-microbe.svg imgs/rec-plant.svg imgs/rec-power.svg imgs/rec-preservation.svg
imgs/rec-science.svg imgs/rec-steel.svg imgs/rec-titanium.svg imgs/rec-wild.svg
imgs/tag-animal.svg imgs/tag-building.svg imgs/tag-city.svg imgs/tag-earth.svg
imgs/tag-event.svg imgs/tag-jovian.svg imgs/tag-microbe.svg imgs/tag-none.svg
imgs/tag-plant.svg imgs/tag-power.svg imgs/tag-science.svg imgs/tag-space.svg
imgs/tag-venus.svg imgs/tag-wild.svg imgs/tile-city.svg imgs/tile-empty.svg
imgs/tile-greenery.svg imgs/tile-ocean.svg imgs/tile-special.svg
imgs/banner/id.png
""".split()


def mapear_imagens():
    if PASTA_IMGS.is_dir():
        arquivos = sorted(
            p for p in PASTA_IMGS.rglob("*")
            if p.is_file() and p.suffix.lower() in EXTENSOES
        )
        caminhos = [p.relative_to(AQUI).as_posix() for p in arquivos]
    else:
        print("Aviso: pasta imgs/ não encontrada; usando a lista de imagens conhecida.")
        caminhos = IMGS_CONHECIDAS
    mapa = {}
    banners = {}
    for caminho in caminhos:
        p = Path(caminho)
        if p.parent.name == "banner":
            if p.stem == "id":  # nome-modelo: imgs/banner/id.png -> imgs/banner/<id da carta>.png
                continue
            if p.stem in banners:
                print(f"Aviso: banner repetido: {p.stem} ({caminho} ignorado)")
                continue
            banners[p.stem] = caminho
            continue
        if p.stem in mapa:
            print(f"Aviso: nome repetido em imgs/: {p.stem} ({caminho} ignorado)")
            continue
        mapa[p.stem] = caminho
    return mapa, banners


def texto_do_no(no):
    """Texto de um nó do parágrafo, incluindo o que estiver dentro de <text:span>,
    <text:a> etc. (formatação parcial na célula não pode fazer o texto sumir)."""
    if no.nodeType == no.TEXT_NODE:
        return str(no.data)
    nome = no.qname[1] if no.qname else ""
    if nome == "s":  # <text:s text:c="N"/> = N espaços seguidos
        return " " * int(no.getAttribute("c") or 1)
    if nome == "tab":
        return "\t"
    if nome == "line-break":
        return "\n"
    return "".join(texto_do_no(filho) for filho in no.childNodes)


def valor_da_celula(celula):
    """Texto exibido na célula (vários parágrafos viram linhas separadas por \\n)."""
    paragrafos = celula.getElementsByType(P)
    if paragrafos:
        return "\n".join(
            "".join(texto_do_no(n) for n in p.childNodes) for p in paragrafos
        )
    return celula.getAttribute("value") or celula.getAttribute("stringvalue") or ""


def linhas_da_tabela(planilha):
    """Cada linha de uma tabela ODF como lista de textos (células repetidas expandidas)."""
    celula_normal = TableCell().qname
    celula_coberta = CoveredTableCell().qname
    for linha in planilha.getElementsByType(TableRow):
        valores = []
        for celula in linha.childNodes:
            if celula.qname not in (celula_normal, celula_coberta):
                continue
            repetir = int(celula.getAttribute("numbercolumnsrepeated") or 1)
            # célula escondida por uma mesclagem conta como coluna vazia
            valor = valor_da_celula(celula) if celula.qname == celula_normal else ""
            valores.extend([valor] * repetir)
        yield valores


def ler_cartas():
    if not ENTRADA.is_file():
        sys.exit(f"Erro: arquivo {ENTRADA} não encontrado.")
    doc = load(str(ENTRADA))
    tabelas = {t.getAttribute("name"): t for t in doc.spreadsheet.getElementsByType(Table)}
    meta_por_aba = {aba: (cat, ori) for aba, cat, ori in PLANILHAS_PADRAO}

    if PLANILHA is not None:
        if PLANILHA not in tabelas:
            sys.exit(f"Erro: planilha '{PLANILHA}' não encontrada em {ENTRADA.name}.")
        cat, ori = meta_por_aba.get(PLANILHA, (PLANILHA, "vertical"))
        alvos = [(PLANILHA, cat, ori)]
    else:
        alvos = [(aba, cat, ori) for aba, cat, ori in PLANILHAS_PADRAO if aba in tabelas]
        if not alvos:
            sys.exit(f"Erro: nenhuma planilha padrão encontrada em {ENTRADA.name}.")

    cartas = []
    for aba, categoria, orientacao in alvos:
        linhas = linhas_da_tabela(tabelas[aba])
        cabecalho = [c.strip() for c in next(linhas, [])]
        for valores in linhas:
            carta = {k: v.strip() for k, v in zip(cabecalho, valores) if k}
            if not carta.get("id"):
                continue
            limpa = {k: v for k, v in carta.items() if v}
            limpa["categoria"] = categoria
            limpa["orientacao"] = orientacao
            cartas.append(limpa)
    return cartas, len(alvos)


def tokens_de(valor):
    saida = []
    for parte in valor.split():
        saida.extend(q for q in re.split(r"(/|\*)", parte) if q)
    return saida


def conferir_icones(cartas, imagens):
    faltando = {}
    for carta in cartas:
        for coluna, valor in carta.items():
            if coluna in COLUNAS_SEM_TOKENS:
                continue
            for token in tokens_de(valor):
                m = ICONE.match(token)
                if m and m.group(1) not in imagens and m.group(1) not in SEM_ICONE_OK:
                    lista = faltando.setdefault(m.group(1), [])
                    if carta["id"] not in lista:
                        lista.append(carta["id"])
    for nome, ids in sorted(faltando.items()):
        print(f"Aviso: sem imagem para '{nome}' ({len(ids)}x: {', '.join(ids[:6])}{'…' if len(ids) > 6 else ''})")


def main():
    imagens, banners = mapear_imagens()
    cartas, n_abas = ler_cartas()
    conferir_icones(cartas, imagens)
    ids = {c["id"] for c in cartas}
    com_arte = sum(1 for i in ids if i in banners)
    sem_carta = sorted(set(banners) - ids)
    if sem_carta:
        print(f"Aviso: banners sem carta na planilha: {', '.join(sem_carta[:10])}{'…' if len(sem_carta) > 10 else ''}")

    with open(SAIDA, "w", encoding="utf-8") as f:
        f.write("// Arquivo gerado por gerar_cartas.py — não edite à mão.\n")
        f.write("const CARTAS = [\n")
        for i, carta in enumerate(cartas):
            virgula = "," if i < len(cartas) - 1 else ""
            f.write("  " + json.dumps(carta, ensure_ascii=False) + virgula + "\n")
        f.write("];\n\n")
        f.write("const IMAGENS = " + json.dumps(imagens, ensure_ascii=False, indent=2) + ";\n\n")
        f.write("const BANNERS = " + json.dumps(banners, ensure_ascii=False, indent=2) + ";\n")

    print(f"{len(cartas)} cartas ({n_abas} aba{'s' if n_abas != 1 else ''}), {len(imagens)} imagens, {com_arte} artes em imgs/banner/ -> {SAIDA.name}")


if __name__ == "__main__":
    main()
