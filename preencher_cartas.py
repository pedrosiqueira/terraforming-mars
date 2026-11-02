from copy import deepcopy
from pathlib import Path
import csv

from lxml import etree


# Coloque este script na mesma pasta de content.xml e costs.csv.
PASTA = Path(__file__).resolve().parent
ARQUIVO_XML = PASTA / "content.xml"
ARQUIVO_CSV = PASTA / "costs.csv"
SAIDA_XML = PASTA / "content_gerado.xml"

NS = {
    "draw": "urn:oasis:names:tc:opendocument:xmlns:drawing:1.0",
    "text": "urn:oasis:names:tc:opendocument:xmlns:text:1.0",
    "svg": "urn:oasis:names:tc:opendocument:xmlns:svg-compatible:1.0",
}

DRAW = f"{{{NS['draw']}}}"
SVG = f"{{{NS['svg']}}}"


def paragrafos(objeto):
    return objeto.xpath(".//text:p", namespaces=NS)


def texto(paragrafo):
    return "".join(paragrafo.itertext()).strip()


def limpar_textos(objeto):
    """Remove textos dos parágrafos, preservando imagens e formas."""
    for paragrafo in paragrafos(objeto):
        for filho in list(paragrafo):
            paragrafo.remove(filho)
        paragrafo.text = None


def localizar_paragrafo(carta, marcador):
    encontrados = [p for p in paragrafos(carta) if texto(p) == marcador]
    if len(encontrados) != 1:
        raise ValueError(
            f"Esperava encontrar exatamente um marcador '{marcador}' na carta; "
            f"encontrei {len(encontrados)}."
        )
    return encontrados[0]


def objeto_do_paragrafo(paragrafo):
    objeto = paragrafo.getparent()
    while objeto is not None:
        if objeto.tag in (DRAW + "frame", DRAW + "custom-shape", DRAW + "line"):
            return objeto
        objeto = objeto.getparent()
    raise ValueError("Não foi possível localizar o objeto do marcador.")


def definir_texto(paragrafo, valor):
    for filho in list(paragrafo):
        paragrafo.remove(filho)
    paragrafo.text = str(valor)


def localizar_cartas(pagina):
    # Cada carta-modelo é um grupo de primeiro nível que contém o marcador z9.
    return [
        objeto
        for objeto in pagina
        if objeto.tag == DRAW + "g"
        and any(texto(p) == "z9" for p in paragrafos(objeto))
    ]


def localizar_referencias(pagina):
    """Indexa os objetos de referência de primeiro nível pelo texto identificador."""
    referencias = {}

    for frame in pagina.findall(DRAW + "frame"):
        for paragrafo in paragrafos(frame):
            nome = texto(paragrafo)
            if not nome:
                continue

            chave = nome.casefold()
            if chave in referencias:
                raise ValueError(
                    f"Existe mais de um objeto de referência '{nome}'. "
                    "Deixe apenas um objeto de referência com esse rótulo."
                )
            referencias[chave] = frame

    return referencias


def localizar_referencia(referencias, nome, coluna):
    chave = (nome or "").strip().casefold()
    if chave not in referencias:
        raise ValueError(
            f"Não existe objeto de referência com o texto '{nome}' "
            f"(coluna {coluna}). Se for uma tag, confira o rótulo no XML."
        )
    return referencias[chave]


def localizar_referencia_venus(referencias):
    # A coluna v2 pode conter 'venus' ou 'vn'.
    for nome in ("venus", "vn"):
        if nome in referencias:
            return referencias[nome]
    raise ValueError(
        "Não existe objeto de referência para Vênus. "
        "Use o texto 'Venus' ou 'vn' no objeto de referência do Draw."
    )


def copiar_geometria(origem, destino):
    # Mantém a posição e o tamanho do marcador que será substituído.
    for atributo in ("x", "y", "width", "height"):
        valor = origem.get(SVG + atributo)
        if valor is not None:
            destino.set(SVG + atributo, valor)


def substituir_icone(carta, coluna, categoria, referencias):
    paragrafo = localizar_paragrafo(carta, coluna)
    objeto_antigo = objeto_do_paragrafo(paragrafo)
    categoria = (categoria or "").strip()

    if not categoria:
        objeto_antigo.getparent().remove(objeto_antigo)
        return

    referencia = localizar_referencia(referencias, categoria, coluna)
    objeto_novo = deepcopy(referencia)
    copiar_geometria(objeto_antigo, objeto_novo)
    limpar_textos(objeto_novo)
    objeto_antigo.getparent().replace(objeto_antigo, objeto_novo)


def processar_v2(carta, tipo, referencias):
    paragrafo = localizar_paragrafo(carta, "v2")
    objeto_antigo = objeto_do_paragrafo(paragrafo)
    tipo = (tipo or "").strip().casefold()

    if tipo in ("venus", "vn"):
        referencia = localizar_referencia_venus(referencias)
        objeto_novo = deepcopy(referencia)
        copiar_geometria(objeto_antigo, objeto_novo)
        limpar_textos(objeto_novo)
        objeto_antigo.getparent().replace(objeto_antigo, objeto_novo)

    elif tipo == "corporate":
        # Corporate mantém a imagem original; remove somente o texto v2.
        limpar_textos(objeto_antigo)

    elif tipo in ("standard", "promo", ""):
        objeto_antigo.getparent().remove(objeto_antigo)

    else:
        raise ValueError(f"Tipo desconhecido na coluna v2: '{tipo}'.")


def processar_carta(carta, registro, referencias):
    # Substitui os textos pelos valores das respectivas colunas do CSV.
    for coluna in ("z9", "z0", "z1"):
        definir_texto(
            localizar_paragrafo(carta, coluna),
            (registro[coluna] or "").strip(),
        )

    processar_v2(carta, registro["v2"], referencias)

    # Substitui os ícones de categoria ou remove os objetos se a coluna estiver vazia.
    for coluna in ("z7", "z6", "z5"):
        substituir_icone(carta, coluna, registro[coluna], referencias)



def main():

    with ARQUIVO_CSV.open("r", encoding="utf-8-sig", newline="") as arquivo:
        leitor = csv.DictReader(arquivo, delimiter="\t")
        registros = list(leitor)
        colunas = set(leitor.fieldnames or [])

    obrigatorias = {"z9", "z0", "z1", "v2", "z7", "z6", "z5"}
    faltantes = obrigatorias - colunas
    if faltantes:
        raise ValueError(f"Colunas ausentes no CSV: {', '.join(sorted(faltantes))}")
    if not registros:
        raise ValueError("O CSV não contém registros.")

    parser = etree.XMLParser(
        remove_blank_text=False,
        resolve_entities=False,
        no_network=True,
    )
    arvore = etree.parse(str(ARQUIVO_XML), parser)
    raiz = arvore.getroot()
    pagina_modelo = raiz.find(".//" + DRAW + "page")
    if pagina_modelo is None:
        raise ValueError("Não encontrei draw:page no XML de entrada.")

    cartas_modelo = localizar_cartas(pagina_modelo)
    if not cartas_modelo:
        raise ValueError(
            f"Não encontrei cartas-modelo com o marcador z9 em {ARQUIVO_XML.name}."
        )

    referencias_modelo = localizar_referencias(pagina_modelo)
    quantidade_por_pagina = len(cartas_modelo)

    # Valida previamente todas as referências usadas no CSV.
    for indice, registro in enumerate(registros, start=1):
        for coluna in ("z7", "z6", "z5"):
            categoria = (registro[coluna] or "").strip()
            if categoria:
                localizar_referencia(referencias_modelo, categoria, coluna)

        tipo_v2 = (registro["v2"] or "").strip().casefold()
        if tipo_v2 in ("venus", "vn"):
            localizar_referencia_venus(referencias_modelo)
        elif tipo_v2 not in ("corporate", "standard", "promo", ""):
            raise ValueError(
                f"Registro {indice} do CSV: tipo desconhecido na coluna v2: "
                f"'{registro['v2']}'."
            )

    desenho = pagina_modelo.getparent()
    modelo_original = deepcopy(pagina_modelo)
    total_paginas = (
        len(registros) + quantidade_por_pagina - 1
    ) // quantidade_por_pagina

    for indice_pagina in range(total_paginas):
        inicio = indice_pagina * quantidade_por_pagina
        lote = registros[inicio : inicio + quantidade_por_pagina]

        if indice_pagina == 0:
            pagina = pagina_modelo
        else:
            pagina = deepcopy(modelo_original)
            desenho.append(pagina)

        pagina.set(DRAW + "name", f"page{indice_pagina + 1}")
        referencias = localizar_referencias(pagina)
        cartas = localizar_cartas(pagina)

        for carta, registro in zip(cartas, lote):
            processar_carta(carta, registro, referencias)

        # Remove posições sem carta na última página.
        for carta_sobrando in cartas[len(lote) :]:
            carta_sobrando.getparent().remove(carta_sobrando)

    arvore.write(
        str(SAIDA_XML),
        encoding="UTF-8",
        xml_declaration=True,
    )

    print(f"XML de entrada: {ARQUIVO_XML.name}")
    print(f"CSV de entrada: {ARQUIVO_CSV.name}")
    print(f"Arquivo gerado: {SAIDA_XML}")
    print(f"Cartas processadas: {len(registros)}")
    print(f"Páginas geradas: {total_paginas}")


if __name__ == "__main__":
    main()
