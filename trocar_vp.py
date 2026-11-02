"""Substitui o texto-marcador 'z8' de cada carta de terraforming-mars-1.odg
pelo valor da coluna 'z8' (pontos de vitória) da linha correspondente em costs.csv.

A correspondência usa o número de 3 dígitos (z9) que já está escrito em cada carta.
Quando a carta não tem pontuação (valor vazio), remove o objeto do ícone de VP.
"""

import csv
import io
import shutil
import zipfile
from pathlib import Path

from lxml import etree

PASTA = Path(__file__).resolve().parent
ODG = PASTA / "terraforming-mars-1.odg"
CSV = PASTA / "costs.csv"
BACKUP = PASTA / "terraforming-mars-1.backup.odg"

T = "urn:oasis:names:tc:opendocument:xmlns:text:1.0"
DRAW = "urn:oasis:names:tc:opendocument:xmlns:drawing:1.0"


def texto(paragrafo):
    return "".join(paragrafo.itertext()).strip()


def definir_texto(paragrafo, valor):
    for filho in list(paragrafo):
        paragrafo.remove(filho)
    paragrafo.text = str(valor)


def objeto_do_paragrafo(paragrafo):
    objeto = paragrafo.getparent()
    while objeto is not None:
        if objeto.tag in (
            f"{{{DRAW}}}frame",
            f"{{{DRAW}}}custom-shape",
            f"{{{DRAW}}}line",
        ):
            return objeto
        objeto = objeto.getparent()
    raise ValueError("Não foi possível localizar o objeto do marcador.")


def carregar_registros():
    with CSV.open("r", encoding="utf-8-sig", newline="") as arquivo:
        leitor = csv.DictReader(arquivo, delimiter="\t")
        registros = {}
        for linha in leitor:
            if not (linha.get("z9") or "").strip():
                continue
            registros[int(linha["z9"].strip())] = linha
    return registros


def main():
    registros = carregar_registros()

    parser = etree.XMLParser(remove_blank_text=False, resolve_entities=False, no_network=True)
    conteudo = ODG.read_bytes() if hasattr(ODG, "read_bytes") else None
    with zipfile.ZipFile(ODG) as zf:
        nomes = [i.filename for i in zf.infolist()]
        dados = {i.filename: zf.read(i.filename) for i in zf.infolist()}
        informacoes = {i.filename: i for i in zf.infolist()}

    arvore = etree.parse(io.BytesIO(dados["content.xml"]), parser)
    raiz = arvore.getroot()

    pai = {c: p for p in raiz.iter() for c in p}

    def grupo_da_carta(paragrafo):
        atual = paragrafo
        while atual in pai:
            atual = pai[atual]
            if atual.tag == f"{{{DRAW}}}g":
                return atual
        return None

    def numero_da_carta(carta):
        numeros = [
            t for t in (texto(p) for p in carta.iter(f"{{{T}}}p"))
            if t.isdigit() and len(t) == 3
        ]
        if len(numeros) != 1:
            raise ValueError(f"Carta com número ambíguo ou ausente: {numeros}")
        return int(numeros[0])

    marcadores = [p for p in raiz.iter(f"{{{T}}}p") if texto(p) == "z8"]
    if not marcadores:
        raise ValueError("Nenhum marcador 'z8' encontrado no content.xml.")

    substituidos = 0
    for paragrafo in marcadores:
        carta = grupo_da_carta(paragrafo)
        if carta is None:
            raise ValueError("Marcador 'z8' fora de um grupo de carta.")
        numero = numero_da_carta(carta)
        registro = registros.get(numero)
        if registro is None:
            raise ValueError(f"Carta {numero} sem linha correspondente no CSV.")
        valor = (registro.get("z8") or "").strip()

        if valor:
            definir_texto(paragrafo, valor)
        else:
            # Sem pontuação: remove o objeto inteiro (moldura do ícone de VP).
            objeto = objeto_do_paragrafo(paragrafo)
            objeto.getparent().remove(objeto)

        substituidos += 1

    if substituidos != len(registros):
        raise ValueError(
            f"Substitui {substituidos} marcadores, mas o CSV tem {len(registros)} registros."
        )

    dados["content.xml"] = etree.tostring(
        arvore, encoding="UTF-8", xml_declaration=True
    )

    if not BACKUP.exists():
        shutil.copy2(ODG, BACKUP)

    tmp = ODG.with_suffix(".odg.tmp")
    with zipfile.ZipFile(tmp, "w") as novo:
        for nome in nomes:
            info = informacoes[nome]
            novo.writestr(
                zipfile.ZipInfo(nome, date_time=info.date_time),
                dados[nome],
                compress_type=info.compress_type,
            )
            if info.external_attr:
                info_dest = novo.getinfo(nome)
                info_dest.external_attr = info.external_attr
    tmp.replace(ODG)

    print(f"Cartas atualizadas: {substituidos}")
    print(f"Backup: {BACKUP.name}")


if __name__ == "__main__":
    main()
