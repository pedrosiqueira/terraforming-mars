"""Substitui os marcadores z2, z3 e z4 das cartas pelos custos/ícones do CSV.

Entradas esperadas na mesma pasta deste script:
    terraforming-mars-1.odg
    costs.csv

O ODG é atualizado no próprio arquivo. Antes disso, é criado um backup
terraforming-mars-1.backup.odg (sem sobrescrever um backup existente).
"""

from copy import deepcopy
import csv
import io
import re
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
SVG = "{urn:oasis:names:tc:opendocument:xmlns:svg-compatible:1.0}"

TAG_P = f"{{{T}}}p"
TAG_G = f"{{{DRAW}}}g"
TAG_FRAME = f"{{{DRAW}}}frame"
TAG_CUSTOM_SHAPE = f"{{{DRAW}}}custom-shape"
TAG_LINE = f"{{{DRAW}}}line"

SLOTS = ("z2", "z3", "z4")
ICON_CODES = {
    "An", "Cl", "Ct", "Et", "Fl", "Gn", "Jv", "Mc", "Oc",
    "Ox", "Pl", "Pw", "Sc", "Tp", "TR", "Ve", "Vn",
}


# ---------------------------------------------------------------------------
# Funções básicas de manipulação do XML
# ---------------------------------------------------------------------------

def texto(paragrafo):
    return "".join(paragrafo.itertext()).strip()


def paragrafos(objeto):
    return objeto.iter(TAG_P)


def definir_texto(paragrafo, valor):
    """Substitui o conteúdo textual sem alterar os atributos de estilo do parágrafo."""
    for filho in list(paragrafo):
        paragrafo.remove(filho)
    paragrafo.text = str(valor)


def limpar_textos(objeto):
    """Remove os rótulos das cópias dos ícones, preservando as imagens."""
    for paragrafo in paragrafos(objeto):
        definir_texto(paragrafo, "")


def objeto_do_paragrafo(paragrafo):
    objeto = paragrafo.getparent()
    while objeto is not None:
        if objeto.tag in (TAG_FRAME, TAG_CUSTOM_SHAPE, TAG_LINE):
            return objeto
        objeto = objeto.getparent()
    raise ValueError("Não foi possível localizar o objeto do marcador.")


def grupo_da_carta(paragrafo, pais):
    atual = paragrafo
    while atual in pais:
        atual = pais[atual]
        if atual.tag == TAG_G:
            return atual
    return None


def numero_da_carta(carta):
    numeros = [
        t for t in (texto(p) for p in carta.iter(TAG_P))
        if t.isdigit() and len(t) == 3
    ]
    if len(numeros) != 1:
        raise ValueError(f"Carta com número ambíguo ou ausente: {numeros}")
    return int(numeros[0])


def localizar_paragrafo(carta, marcador):
    encontrados = [p for p in paragrafos(carta) if texto(p) == marcador]
    if len(encontrados) != 1:
        raise ValueError(
            f"Carta: esperava exatamente um marcador '{marcador}', "
            f"mas encontrei {len(encontrados)}."
        )
    return encontrados[0]


def copiar_geometria(origem, destino):
    """Copia posição e dimensões do marcador para um ícone."""
    for atributo in ("x", "y", "width", "height"):
        valor = origem.get(SVG + atributo)
        if valor is not None:
            destino.set(SVG + atributo, valor)


def copiar_posicao(origem, destino):
    """Copia somente x/y; o objeto de texto conserva o tamanho do modelo '+'."""
    for atributo in ("x", "y"):
        valor = origem.get(SVG + atributo)
        if valor is not None:
            destino.set(SVG + atributo, valor)


# ---------------------------------------------------------------------------
# Carregamento do CSV e das referências de ícones
# ---------------------------------------------------------------------------

def carregar_registros():
    if not CSV.exists():
        raise FileNotFoundError(
            f"Não encontrei {CSV.name}. Coloque costs.csv na mesma pasta do script."
        )

    with CSV.open("r", encoding="utf-8-sig", newline="") as arquivo:
        leitor = csv.DictReader(arquivo, delimiter="\t")
        colunas = set(leitor.fieldnames or [])
        obrigatorias = {"z9", "z2", "z3", "z4"}
        faltantes = obrigatorias - colunas
        if faltantes:
            raise ValueError(
                "Colunas ausentes no CSV: " + ", ".join(sorted(faltantes))
            )

        registros = {}
        for numero_linha, linha in enumerate(leitor, start=2):
            identificador = (linha.get("z9") or "").strip()
            # Linhas sem z9 não correspondem a uma carta numerada no ODG.
            if not identificador:
                continue
            try:
                numero = int(identificador)
            except ValueError as erro:
                raise ValueError(
                    f"Valor inválido em z9 na linha {numero_linha}: {identificador!r}"
                ) from erro
            if numero in registros:
                raise ValueError(f"O CSV contém z9 duplicado: {numero:03d}.")
            registros[numero] = linha

    if not registros:
        raise ValueError("O CSV não contém registros com z9 preenchido.")
    return registros


def valor_y_em_cm(frame):
    valor = frame.get(SVG + "y", "")
    correspondencia = re.fullmatch(r"\s*(-?\d+(?:\.\d+)?)cm\s*", valor)
    return float(correspondencia.group(1)) if correspondencia else None


def localizar_referencias(primeira_pagina):
    """Indexa os ícones pelo rótulo, usando os quadros diretamente na primeira página."""
    candidatas = {codigo: [] for codigo in ICON_CODES}

    for frame in primeira_pagina.findall(TAG_FRAME):
        rotulos = [texto(p) for p in paragrafos(frame) if texto(p)]
        for rotulo in rotulos:
            # A correspondência é intencionalmente sensível a maiúsculas:
            # Vn e vn, por exemplo, são rótulos diferentes no desenho.
            if rotulo in candidatas:
                candidatas[rotulo].append(frame)

    referencias = {}
    for codigo, objetos in candidatas.items():
        if not objetos:
            continue
        if len(objetos) == 1:
            referencias[codigo] = objetos[0]
            continue

        if codigo == "Pw":
            # O arquivo possui dois quadros rotulados Pw: um círculo na faixa
            # y=-1 cm e um ícone quadrado em outra posição. Para os requisitos
            # z2-z4, usa-se o círculo alinhado à faixa dos demais ícones.
            circulares = [obj for obj in objetos if valor_y_em_cm(obj) == -1.0]
            if len(circulares) == 1:
                referencias[codigo] = circulares[0]
                continue

        posicoes = [obj.get(SVG + "y") for obj in objetos]
        raise ValueError(
            f"Existe mais de um objeto de referência '{codigo}' "
            f"(posições y: {posicoes})."
        )

    return referencias


# ---------------------------------------------------------------------------
# Substituição dos slots z2, z3 e z4
# ---------------------------------------------------------------------------

def obter_objetos_slots(carta):
    objetos = {}
    for slot in SLOTS:
        paragrafo = localizar_paragrafo(carta, slot)
        objetos[slot] = objeto_do_paragrafo(paragrafo)
    return objetos


def substituir_por_icone(objeto_antigo, codigo, referencias):
    referencia = referencias.get(codigo)
    if referencia is None:
        return False

    objeto_novo = deepcopy(referencia)
    copiar_geometria(objeto_antigo, objeto_novo)
    limpar_textos(objeto_novo)
    objeto_antigo.getparent().replace(objeto_antigo, objeto_novo)
    return True


def substituir_por_texto(objeto_antigo, valor, modelo_texto):
    """Usa uma cópia do objeto '+', mantendo seu estilo e a posição do slot."""
    objeto_novo = deepcopy(modelo_texto)
    copiar_posicao(objeto_antigo, objeto_novo)

    paragrafos_novos = list(paragrafos(objeto_novo))
    if len(paragrafos_novos) != 1:
        raise ValueError("O objeto-modelo '+' não possui exatamente um parágrafo.")
    definir_texto(paragrafos_novos[0], valor)

    objeto_antigo.getparent().replace(objeto_antigo, objeto_novo)


def remover_objeto(objeto):
    pai = objeto.getparent()
    if pai is not None:
        pai.remove(objeto)


def encontrar_modelo_texto(primeira_pagina):
    """Obtém o quadro que contém somente '+' e será usado como modelo textual."""
    for paragrafo in primeira_pagina.iter(TAG_P):
        if texto(paragrafo) != "+":
            continue
        objeto = objeto_do_paragrafo(paragrafo)
        if objeto.tag == TAG_FRAME:
            return objeto
    raise ValueError("Não encontrei na primeira página o objeto de texto '+'.")


def interpretar_z2(valor, referencias):
    """Interpreta z2 como texto + ícone à direita/esquerda ou como texto puro."""
    valor = (valor or "").strip()
    if not valor:
        return ("vazio", "", "")

    # Um único código de ícone: somente z2 recebe o ícone.
    if valor in ICON_CODES:
        if valor in referencias:
            return ("icone_unico", valor, "")
        return ("texto", valor, "")

    partes = valor.split()
    primeiro_eh_icone = partes[0] in ICON_CODES
    ultimo_eh_icone = partes[-1] in ICON_CODES

    # Ícone no começo, como "Tp ≤ -18": ícone em z2, texto em z3.
    if primeiro_eh_icone and not ultimo_eh_icone:
        codigo = partes[0]
        restante = " ".join(partes[1:])
        if codigo in referencias and restante:
            return ("icone_inicio", codigo, restante)

    # Ícone no final, como "-4 Tp" ou "3 Oc": texto em z2, ícone em z3.
    if ultimo_eh_icone and not primeiro_eh_icone:
        codigo = partes[-1]
        restante = " ".join(partes[:-1])
        if codigo in referencias and restante:
            return ("icone_fim", restante, codigo)

    # Fórmulas mais complexas ou ícones ausentes ficam como texto integral.
    return ("texto", valor, "")


def processar_carta(carta, registro, referencias, modelo_texto):
    objetos = obter_objetos_slots(carta)
    valores = {slot: (registro.get(slot) or "").strip() for slot in SLOTS}

    # Se z3 ou z4 vier preenchido, os campos são tratados individualmente
    # como ícones (ex.: An / Mc / Pl). Campo vazio remove o slot.
    if valores["z3"] or valores["z4"]:
        for slot in SLOTS:
            valor = valores[slot]
            objeto = objetos[slot]
            if not valor:
                remover_objeto(objeto)
            elif not substituir_por_icone(objeto, valor, referencias):
                substituir_por_texto(objeto, valor, modelo_texto)
        return

    # Sem z3/z4: interpreta o conteúdo completo de z2.
    tipo, primeiro, segundo = interpretar_z2(valores["z2"], referencias)

    if tipo == "vazio":
        for slot in SLOTS:
            remover_objeto(objetos[slot])

    elif tipo == "icone_unico":
        if not substituir_por_icone(objetos["z2"], primeiro, referencias):
            substituir_por_texto(objetos["z2"], primeiro, modelo_texto)
        remover_objeto(objetos["z3"])
        remover_objeto(objetos["z4"])

    elif tipo == "icone_inicio":
        if not substituir_por_icone(objetos["z2"], primeiro, referencias):
            substituir_por_texto(objetos["z2"], valores["z2"], modelo_texto)
            remover_objeto(objetos["z3"])
        else:
            substituir_por_texto(objetos["z3"], segundo, modelo_texto)
        remover_objeto(objetos["z4"])

    elif tipo == "icone_fim":
        if not substituir_por_icone(objetos["z3"], segundo, referencias):
            substituir_por_texto(objetos["z2"], valores["z2"], modelo_texto)
        else:
            substituir_por_texto(objetos["z2"], primeiro, modelo_texto)
        remover_objeto(objetos["z4"])

    else:  # texto puro, sem ícone reconhecido
        substituir_por_texto(objetos["z2"], primeiro, modelo_texto)
        remover_objeto(objetos["z3"])
        remover_objeto(objetos["z4"])


# ---------------------------------------------------------------------------
# Execução e gravação segura do ODG
# ---------------------------------------------------------------------------

def copiar_zip_com_content_atualizado(caminho, dados, nomes, informacoes):
    temporario = caminho.with_suffix(".odg.tmp")
    with zipfile.ZipFile(temporario, "w") as novo:
        for nome in nomes:
            info = informacoes[nome]
            novo_info = zipfile.ZipInfo(nome, date_time=info.date_time)
            novo_info.compress_type = info.compress_type
            novo_info.comment = info.comment
            novo_info.extra = info.extra
            novo_info.internal_attr = info.internal_attr
            novo_info.external_attr = info.external_attr
            novo_info.create_system = info.create_system
            novo.writestr(novo_info, dados[nome])
    temporario.replace(caminho)


def main():
    if not ODG.exists():
        raise FileNotFoundError(
            f"Não encontrei {ODG.name}. Coloque o arquivo ODG na mesma pasta do script."
        )

    registros = carregar_registros()

    parser = etree.XMLParser(
        remove_blank_text=False,
        resolve_entities=False,
        no_network=True,
    )

    with zipfile.ZipFile(ODG, "r") as arquivo_zip:
        nomes = arquivo_zip.namelist()
        dados = {nome: arquivo_zip.read(nome) for nome in nomes}
        informacoes = {info.filename: info for info in arquivo_zip.infolist()}

    if "content.xml" not in dados:
        raise ValueError("O arquivo ODG não contém content.xml.")

    arvore = etree.parse(io.BytesIO(dados["content.xml"]), parser)
    raiz = arvore.getroot()
    paginas = raiz.findall(f".//{{{DRAW}}}page")
    if not paginas:
        raise ValueError("Não encontrei páginas no content.xml.")

    primeira_pagina = paginas[0]
    referencias = localizar_referencias(primeira_pagina)
    modelo_texto = encontrar_modelo_texto(primeira_pagina)

    # Localiza cada carta pelo número de três dígitos, como em trocar_vp.py.
    pais = {filho: pai for pai in raiz.iter() for filho in pai}
    marcadores_z2 = [p for p in raiz.iter(TAG_P) if texto(p) == "z2"]
    if not marcadores_z2:
        raise ValueError("Nenhum marcador 'z2' encontrado no content.xml.")

    cartas = {}
    for marcador in marcadores_z2:
        carta = grupo_da_carta(marcador, pais)
        if carta is None:
            raise ValueError("Marcador 'z2' fora de um grupo de carta.")
        numero = numero_da_carta(carta)
        if numero in cartas:
            raise ValueError(f"Mais de uma carta com número {numero:03d} no ODG.")
        cartas[numero] = carta

    numeros_csv = set(registros)
    numeros_odg = set(cartas)
    faltam_no_odg = sorted(numeros_csv - numeros_odg)
    faltam_no_csv = sorted(numeros_odg - numeros_csv)
    if faltam_no_odg or faltam_no_csv:
        detalhes = []
        if faltam_no_odg:
            detalhes.append(
                "cartas do CSV ausentes no ODG: "
                + ", ".join(f"{n:03d}" for n in faltam_no_odg[:20])
            )
        if faltam_no_csv:
            detalhes.append(
                "cartas do ODG ausentes no CSV: "
                + ", ".join(f"{n:03d}" for n in faltam_no_csv[:20])
            )
        raise ValueError("Diferença entre CSV e ODG — " + "; ".join(detalhes))

    # Garante que cada carta tenha os três slots e processa na ordem do número.
    for numero in sorted(cartas):
        processar_carta(cartas[numero], registros[numero], referencias, modelo_texto)

    # Verifica que nenhum marcador z2/z3/z4 permaneceu nas cartas.
    restantes = [p for p in raiz.iter(TAG_P) if texto(p) in SLOTS]
    if restantes:
        raise ValueError(
            f"Ainda restam {len(restantes)} marcadores z2/z3/z4 após o processamento."
        )

    dados["content.xml"] = etree.tostring(
        arvore,
        encoding="UTF-8",
        xml_declaration=True,
    )

    if not BACKUP.exists():
        shutil.copy2(ODG, BACKUP)

    copiar_zip_com_content_atualizado(ODG, dados, nomes, informacoes)

    print(f"Cartas atualizadas: {len(cartas)}")
    print(f"Referências de ícones encontradas: {', '.join(sorted(referencias)) or 'nenhuma'}")
    print(f"Arquivo atualizado: {ODG.name}")
    print(f"Backup: {BACKUP.name}")


if __name__ == "__main__":
    main()
