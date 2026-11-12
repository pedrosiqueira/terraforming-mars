"""Substitui a imagem principal das cartas 1 a 208 de terraforming-mars-1.odg
pelos PNGs da pasta imagens (001.png a 208.png).

Requisitos:
    - A largura do quadro da imagem permanece exatamente 51,10 mm (5,11 cm).
    - A altura é recalculada a partir da proporção do novo PNG, para não
      distorcer a imagem.
    - A posição (svg:x/svg:y) e os demais atributos do quadro não mudam.
    - As cartas sem imagem correspondente na pasta (acima de 208) mantêm a
      imagem-modelo.

O ODG é atualizado no próprio arquivo. Antes disso, é criado um backup
terraforming-mars-1.backup.odg (sem sobrescrever um backup existente).
"""

import io
import re
import shutil
import struct
import zipfile
from pathlib import Path

from lxml import etree


PASTA = Path(__file__).resolve().parent
ODG = PASTA / "terraforming-mars-1.odg"
BACKUP = PASTA / "terraforming-mars-1.backup.odg"
PASTA_IMAGENS = PASTA / "imagens"

LARGURA_CM = 5.11  # 51,10 mm
TOLERANCIA_CM = 0.0025  # meia largura do último dígito impresso no atributo
PASTA_PICTURES = "Pictures/terraforming-mars-carta-{numero:03d}.png"

DRAW = "urn:oasis:names:tc:opendocument:xmlns:drawing:1.0"
XLINK = "http://www.w3.org/1999/xlink"
MANIFEST = "urn:oasis:names:tc:opendocument:xmlns:manifest:1.0"

TAG_G = f"{{{DRAW}}}g"
TAG_FRAME = f"{{{DRAW}}}frame"
TAG_IMAGE = f"{{{DRAW}}}image"
HREF = f"{{{XLINK}}}href"
SVG = "{urn:oasis:names:tc:opendocument:xmlns:svg-compatible:1.0}"


# ---------------------------------------------------------------------------
# Manipulação básica de XML e arquivos
# ---------------------------------------------------------------------------

def texto(paragrafo):
    return "".join(paragrafo.itertext()).strip()


def grupo_da_carta(objeto, pais):
    atual = objeto
    while atual in pais:
        atual = pais[atual]
        if atual.tag == TAG_G:
            return atual
    return None


def numero_da_carta(carta):
    numeros = [
        t for t in (texto(p) for p in carta.iter("{urn:oasis:names:tc:opendocument:xmlns:text:1.0}p"))
        if t.isdigit() and len(t) == 3
    ]
    if len(numeros) != 1:
        raise ValueError(f"Carta com número ambíguo ou ausente: {numeros}")
    return int(numeros[0])


def valor_em_cm(valor):
    """Converte um atributo SVG (cm, mm, pt, in) para centímetros."""
    correspondencia = re.fullmatch(
        r"\s*(-?\d+(?:\.\d+)?)\s*(cm|mm|pt|pc|in)\s*", valor or ""
    )
    if not correspondencia:
        return None
    numero = float(correspondencia.group(1))
    unidade = correspondencia.group(2)
    fator = {"cm": 1.0, "mm": 0.1, "pt": 2.54 / 72.0, "pc": 2.54 / 6.0, "in": 2.54}[unidade]
    return numero * fator


def formatar_cm(valor):
    return f"{valor:.4f}".rstrip("0").rstrip(".") + "cm"


def dimensoes_png(caminho):
    """Lê largura e altura em pixels diretamente do cabeçalho do PNG."""
    with caminho.open("rb") as arquivo:
        cabecalho = arquivo.read(33)
    if cabecalho[:8] != b"\x89PNG\r\n\x1a\n":
        raise ValueError(f"{caminho.name} não é um arquivo PNG válido.")
    largura, altura = struct.unpack(">II", cabecalho[16:24])
    return largura, altura


def carregar_imagens():
    """Indexa os PNGs da pasta imagens pelo número da carta."""
    if not PASTA_IMAGENS.exists():
        raise FileNotFoundError(
            f"Não encontrei a pasta {PASTA_IMAGENS.name}. "
            "Coloque-a na mesma pasta do script."
        )

    imagens = {}
    for caminho in sorted(PASTA_IMAGENS.iterdir()):
        correspondencia = re.fullmatch(r"(\d{3})\.png", caminho.name)
        if not correspondencia:
            raise ValueError(
                f"Arquivo inesperado em {PASTA_IMAGENS.name}: {caminho.name}. "
                "Esperava apenas arquivos nomeados como 001.png, 002.png, ..."
            )
        numero = int(correspondencia.group(1))
        if numero in imagens:
            raise ValueError(f"Arquivo duplicado para a carta {numero:03d}.")
        imagens[numero] = caminho

    if not imagens:
        raise ValueError(f"A pasta {PASTA_IMAGENS.name} está vazia.")
    return imagens


# ---------------------------------------------------------------------------
# Localização e substituição das imagens das cartas
# ---------------------------------------------------------------------------

def localizar_quadros(raiz):
    """Indexa, por número de carta, o quadro de imagem principal (≈51,10 mm)."""
    pais = {filho: pai for pai in raiz.iter() for filho in pai}

    quadros = {}
    for imagem in raiz.iter(TAG_IMAGE):
        quadro = imagem.getparent()
        if quadro is None or quadro.tag != TAG_FRAME:
            continue
        largura = valor_em_cm(quadro.get(SVG + "width", ""))
        if largura is None or abs(largura - LARGURA_CM) > TOLERANCIA_CM:
            continue

        carta = grupo_da_carta(quadro, pais)
        if carta is None:
            raise ValueError("Quadro de imagem de carta fora de um grupo de carta.")
        numero = numero_da_carta(carta)
        if numero in quadros:
            raise ValueError(
                f"Mais de um quadro de imagem na carta {numero:03d}."
            )
        quadros[numero] = (quadro, imagem)

    return quadros


def substituir_imagem(quadro, imagem, caminho, numero):
    largura_px, altura_px = dimensoes_png(caminho)
    proporcao = altura_px / largura_px
    altura_cm = round(LARGURA_CM * proporcao, 4)

    quadro.set(SVG + "width", formatar_cm(LARGURA_CM))
    if altura_cm > 0:
        quadro.set(SVG + "height", formatar_cm(altura_cm))
    imagem.set(HREF, PASTA_PICTURES.format(numero=numero))
    return altura_cm


def adicionar_ao_manifest(raiz_manifest, caminho_interno):
    existentes = {
        e.get(f"{{{MANIFEST}}}full-path") for e in raiz_manifest.iter(f"{{{MANIFEST}}}file-entry")
    }
    if caminho_interno in existentes:
        return
    novo = etree.SubElement(raiz_manifest, f"{{{MANIFEST}}}file-entry")
    novo.set(f"{{{MANIFEST}}}full-path", caminho_interno)
    novo.set(f"{{{MANIFEST}}}media-type", "image/png")


# ---------------------------------------------------------------------------
# Gravação segura do ODG
# ---------------------------------------------------------------------------

def copiar_zip_atualizado(caminho, dados, nomes, informacoes):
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
    imagens = carregar_imagens()

    parser = etree.XMLParser(
        remove_blank_text=False,
        resolve_entities=False,
        no_network=True,
    )

    with zipfile.ZipFile(ODG, "r") as arquivo_zip:
        nomes = arquivo_zip.namelist()
        dados = {nome: arquivo_zip.read(nome) for nome in nomes}
        informacoes = {info.filename: info for info in arquivo_zip.infolist()}

    if "content.xml" not in dados or "META-INF/manifest.xml" not in dados:
        raise ValueError("O arquivo ODG não contém content.xml ou META-INF/manifest.xml.")

    arvore = etree.parse(io.BytesIO(dados["content.xml"]), parser)
    raiz = arvore.getroot()
    quadros = localizar_quadros(raiz)
    if not quadros:
        raise ValueError("Não encontrei os quadros de imagem das cartas no content.xml.")

    arvore_manifest = etree.parse(io.BytesIO(dados["META-INF/manifest.xml"]), parser)
    raiz_manifest = arvore_manifest.getroot()

    substituidas = 0
    for numero in sorted(quadros):
        if numero not in imagens:
            continue  # cartas acima do último PNG mantêm a imagem-modelo

        caminho = imagens[numero]
        quadro, imagem = quadros[numero]

        caminho_interno = PASTA_PICTURES.format(numero=numero)
        dados[caminho_interno] = caminho.read_bytes()

        substituir_imagem(quadro, imagem, caminho, numero)
        adicionar_ao_manifest(raiz_manifest, caminho_interno)
        substituidas += 1

    # Confirma que nenhuma carta com PNG disponível ficou para trás.
    faltando = sorted(set(imagens) - set(quadros))
    if faltando:
        detalhes = ", ".join(f"{n:03d}" for n in faltando[:20])
        raise ValueError(f"Cartas sem quadro de imagem localizado: {detalhes}.")

    dados["content.xml"] = etree.tostring(
        arvore,
        encoding="UTF-8",
        xml_declaration=True,
    )
    dados["META-INF/manifest.xml"] = etree.tostring(
        arvore_manifest,
        encoding="UTF-8",
        xml_declaration=True,
    )

    # Garante que todas as imagens vão em ordem determinística após as entradas
    # existentes do pacote.
    for numero in sorted(set(imagens) & set(quadros)):
        nome_interno = PASTA_PICTURES.format(numero=numero)
        nomes.append(nome_interno)
        informacoes[nome_interno] = zipfile.ZipInfo(
            nome_interno, date_time=informacoes["content.xml"].date_time
        )
        informacoes[nome_interno].compress_type = zipfile.ZIP_DEFLATED

    if not BACKUP.exists():
        shutil.copy2(ODG, BACKUP)

    copiar_zip_atualizado(ODG, dados, nomes, informacoes)

    print(f"Cartas com imagem substituída: {substituidas}")
    print(f"Imagens disponíveis na pasta: {len(imagens)}")
    print(f"Arquivo atualizado: {ODG.name}")
    print(f"Backup: {BACKUP.name}")


if __name__ == "__main__":
    main()
