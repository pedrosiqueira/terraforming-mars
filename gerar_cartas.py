#!/usr/bin/env python3
"""Lê cartas.csv (separado por tabulações) e gera dados.js para cartas.html.

Uso: python3 gerar_cartas.py [cartas.csv]

O dados.js tem duas constantes:
  CARTAS   – uma entrada por carta (só as colunas preenchidas)
  IMAGENS  – nome do arquivo sem extensão -> caminho em imgs/
             (ícones como "tag-space", "rec-megacredit", "g-mars"...)
  BANNERS  – id da carta -> caminho da arte em imgs/banner/
             (imgs/banner/001.png é a arte da carta 001; "id" é só o
             nome-modelo e é ignorado)
"""
import csv
import json
import re
import sys
from pathlib import Path

AQUI = Path(__file__).resolve().parent
ENTRADA = Path(sys.argv[1]) if len(sys.argv) > 1 else AQUI / "cartas.csv"
PASTA_IMGS = AQUI / "imgs"
SAIDA = AQUI / "dados.js"

EXTENSOES = {".png", ".svg", ".jpg", ".jpeg", ".webp", ".gif"}
ICONE = re.compile(r"^(?:superscript-)?(?:any-)?((?:rec|prod|tag|tile|par|g|exp)-[a-z0-9-]+)$")
COLUNAS_SEM_TOKENS = {"id", "title", "cost", "text", "context"}
# exp-standard não tem ícone de propósito (carta do jogo base)
SEM_ICONE_OK = {"exp-standard"}

# Usada só se a pasta imgs/ não existir ao lado do script.
IMGS_CONHECIDAS = """
imgs/exp-colonies.svg imgs/exp-corporate.svg imgs/exp-prelude.svg imgs/exp-promo.svg
imgs/exp-turmoil.svg imgs/exp-venus.svg imgs/g-cathedral.png imgs/g-colony.png
imgs/g-mars.png imgs/g-tr.png imgs/par-oxygen.png imgs/par-temperature.png
imgs/par-venus.png imgs/prod-heat.png imgs/prod-megacredit.png imgs/prod-plant.png
imgs/prod-power.png imgs/prod-steel.png imgs/prod-titanium.png imgs/rec-animal.png
imgs/rec-asteroid.png imgs/rec-camp.png imgs/rec-card.png imgs/rec-fighter.png
imgs/rec-floater.png imgs/rec-heat.png imgs/rec-hydroelectric.png imgs/rec-megacredit.png
imgs/rec-microbe.png imgs/rec-plant.png imgs/rec-power.png imgs/rec-science.png
imgs/rec-steel.png imgs/rec-titanium.png imgs/rec-wild.png imgs/tag-animal.png
imgs/tag-building.png imgs/tag-city.png imgs/tag-earth.png imgs/tag-event.png
imgs/tag-jovian.png imgs/tag-microbe.png imgs/tag-plant.png imgs/tag-power.png
imgs/tag-science.png imgs/tag-space.png imgs/tag-venus.png imgs/tag-wild.png
imgs/tile-city.svg imgs/tile-greenery.svg imgs/tile-ocean.svg imgs/tile-special.png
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


def ler_cartas():
    cartas = []
    with open(ENTRADA, encoding="utf-8-sig", newline="") as f:
        for linha in csv.DictReader(f, delimiter="\t"):
            carta = {k.strip(): (v or "").strip() for k, v in linha.items() if k}
            if not carta.get("id"):
                continue
            cartas.append({k: v for k, v in carta.items() if v})
    return cartas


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
                    faltando.setdefault(m.group(1), []).append(carta["id"])
    for nome, ids in sorted(faltando.items()):
        print(f"Aviso: sem imagem para '{nome}' (cartas {', '.join(ids[:6])}{'…' if len(ids) > 6 else ''})")


def main():
    imagens, banners = mapear_imagens()
    cartas = ler_cartas()
    conferir_icones(cartas, imagens)
    ids = {c["id"] for c in cartas}
    com_arte = sum(1 for i in ids if i in banners)
    sem_carta = sorted(set(banners) - ids)
    if sem_carta:
        print(f"Aviso: banners sem carta no CSV: {', '.join(sem_carta[:10])}{'…' if len(sem_carta) > 10 else ''}")

    with open(SAIDA, "w", encoding="utf-8") as f:
        f.write("// Arquivo gerado por gerar_cartas.py — não edite à mão.\n")
        f.write("const CARTAS = [\n")
        for i, carta in enumerate(cartas):
            virgula = "," if i < len(cartas) - 1 else ""
            f.write("  " + json.dumps(carta, ensure_ascii=False) + virgula + "\n")
        f.write("];\n\n")
        f.write("const IMAGENS = " + json.dumps(imagens, ensure_ascii=False, indent=2) + ";\n\n")
        f.write("const BANNERS = " + json.dumps(banners, ensure_ascii=False, indent=2) + ";\n")

    print(f"{len(cartas)} cartas, {len(imagens)} imagens, {com_arte} artes em imgs/banner/ -> {SAIDA.name}")


if __name__ == "__main__":
    main()
