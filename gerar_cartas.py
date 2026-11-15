"""Gera dados.js, o arquivo de dados usado por cartas.html.

Lê cartas.csv (separado por tabulações) e lista a pasta imgs/, depois
escreve dados.js definindo duas constantes globais:

    const IMGS   = {nome: "imgs/nome.png", ...};
    const CARTAS = [{id: "001", title: "...", ...}, ...];

Os cabeçalhos do CSV são normalizados para minúsculas (Tag21 -> tag21) e
todas as colunas são carregadas; quem decide o que usar é o cartas.js.
"""

import csv
import json
from pathlib import Path

PASTA = Path(__file__).resolve().parent
CSV = PASTA / "cartas.csv"
IMG_DIR = PASTA / "imgs"
SAIDA = PASTA / "dados.js"

EXTENSOES_IMAGEM = {".png", ".svg"}


def ler_cartas():
    with CSV.open("r", encoding="utf-8-sig", newline="") as arquivo:
        leitor = csv.DictReader(arquivo, delimiter="\t")
        # campo normalizado -> cabeçalho original (Id -> id, Title -> title, ...)
        cabecalhos = {
            (nome or "").strip().lower(): nome
            for nome in (leitor.fieldnames or [])
        }
        cartas = []
        for linha in leitor:
            carta = {
                campo: (linha.get(original) or "").strip()
                for campo, original in cabecalhos.items()
            }
            carta["cost"] = carta.get("cost", "").lstrip("*")  # custos podem vir com "*"
            cartas.append(carta)
    return cartas


def ler_imagens():
    """Mapa nome -> caminho relativo, a partir da pasta imgs/."""
    return {
        arquivo.stem: f"imgs/{arquivo.name}"
        for arquivo in sorted(IMG_DIR.iterdir())
        if arquivo.suffix.lower() in EXTENSOES_IMAGEM
    }


def js_objeto(nome, dicionario):
    linhas = [
        f"  {json.dumps(chave, ensure_ascii=False)}: {json.dumps(valor, ensure_ascii=False)},"
        for chave, valor in dicionario.items()
    ]
    return f"const {nome} = {{\n" + "\n".join(linhas) + "\n};\n"


def js_lista(nome, itens):
    linhas = [f"  {json.dumps(item, ensure_ascii=False)}," for item in itens]
    return f"const {nome} = [\n" + "\n".join(linhas) + "\n];\n"


def main():
    cartas = ler_cartas()
    imagens = ler_imagens()
    print(f"CSV: {len(cartas)} linhas; imgs/: {len(imagens)} imagens")

    conteudo = (
        "// Gerado por gerar_cartas.py a partir de cartas.csv e imgs/. Não edite à mão.\n\n"
        + js_objeto("IMGS", imagens)
        + "\n"
        + js_lista("CARTAS", cartas)
    )
    SAIDA.write_text(conteudo, encoding="utf-8")
    print(f"Atualizado: {SAIDA.name}")


if __name__ == "__main__":
    main()
