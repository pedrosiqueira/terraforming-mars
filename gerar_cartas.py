"""Gera/atualiza o bloco de dados embutido em cartas.html.

Lê terraforming-mars-cards.csv (separado por tabulações) e lista a pasta imgs/,
depois reescreve os trechos marcados em cartas.html:

    const IMGS   = /* @IMGS@ */   {...};
    const CARTAS = /* @CARTAS@ */ [...];

Todo o resto do arquivo permanece intocado.
"""

import csv
import json
import re
from pathlib import Path

PASTA = Path(__file__).resolve().parent
CSV = PASTA / "terraforming-mars-cards.csv"
HTML = PASTA / "cartas.html"
IMG_DIR = PASTA / "imgs"

# Colunas do CSV -> campos usados pelo cartas.html (os extras também são
# carregados; o nome é normalizado para minúsculas, ex.: Tag21 -> tag21)
COLUNAS = [
    "id", "title", "cost", "type", "expansion", "vp",
    "tag17", "tag16", "tag15", "requisites", "tag12", "tag13", "tag14",
    "tag21", "tag31", "tag41",
]

def ler_cartas():
    with CSV.open("r", encoding="utf-8-sig", newline="") as arquivo:
        leitor = csv.DictReader(arquivo, delimiter="\t")
        # normaliza os cabeçalhos (Id -> id, Title -> title, ...)
        cabecalhos = {
            (nome or "").strip().lower(): nome
            for nome in (leitor.fieldnames or [])
        }
        cartas = []
        for linha in leitor:
            carta = {}
            for campo, original in cabecalhos.items():
                valor = (linha.get(original) or "").strip()
                if campo == "cost":
                    valor = valor.lstrip("*")  # custos podem vir com "*"
                carta[campo] = valor
            cartas.append(carta)
    return cartas

def ler_imagens():
    """Mapa nome -> caminho relativo, a partir da pasta imgs/."""
    imagens = {}
    for arquivo in sorted(IMG_DIR.iterdir()):
        if arquivo.suffix.lower() not in (".png", ".svg"):
            continue
        imagens[arquivo.stem] = "imgs/" + arquivo.name
    return imagens

def substituir(html, marcador, valor_json):
    # o ';' terminador precisa estar no fim da linha (fora de qualquer string)
    padrao = re.compile(
        r"(/\* " + re.escape(marcador) + r" \*/)(.*?)(;[ \t]*$)",
        re.DOTALL | re.MULTILINE,
    )
    if not padrao.search(html):
        raise ValueError(f"Marcador '{marcador}' não encontrado em cartas.html")
    return padrao.sub(lambda m: m.group(1) + valor_json + m.group(3), html, count=1)

def main():
    cartas = ler_cartas()
    imagens = ler_imagens()
    print(f"CSV: {len(cartas)} linhas; imgs/: {len(imagens)} imagens")

    html = HTML.read_text(encoding="utf-8")
    html = substituir(html, "@IMGS@", json.dumps(imagens, ensure_ascii=False))
    html = substituir(html, "@CARTAS@", json.dumps(cartas, ensure_ascii=False))
    HTML.write_text(html, encoding="utf-8")
    print(f"Atualizado: {HTML.name}")

if __name__ == "__main__":
    main()
