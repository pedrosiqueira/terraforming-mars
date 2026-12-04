import sys
import csv
from odf.opendocument import load
from odf.table import Table, TableRow, TableCell
from odf.text import P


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


def get_cell_value(cell):
    paragraphs = cell.getElementsByType(P)
    return "\n".join(
        "".join(texto_do_no(n) for n in paragraph.childNodes)
        for paragraph in paragraphs
    )


def ods_to_csv(ods_file, sheet_name):
    doc = load(ods_file)

    sheets = doc.spreadsheet.getElementsByType(Table)
    sheet = next(
        (s for s in sheets if s.getAttribute("name") == sheet_name),
        None
    )

    if sheet is None:
        raise ValueError(f"Planilha '{sheet_name}' não encontrada.")

    output_file = f"{sheet_name}.csv"

    with open(output_file, "w", newline="", encoding="utf-8") as f:
        writer = csv.writer(f, delimiter="\t")

        for row in sheet.getElementsByType(TableRow):
            values = []

            for cell in row.childNodes:
                if cell.qname == TableCell().qname:
                    repeat = int(cell.getAttribute("numbercolumnsrepeated") or 1)
                    value = cell.getAttribute("value") or cell.getAttribute("stringvalue") or ""

                    if cell.getElementsByType(P):
                        value = get_cell_value(cell)

                    values.extend([value] * repeat)

            writer.writerow(values)

    print(f"Arquivo gerado: {output_file}")


if __name__ == "__main__":
    if len(sys.argv) != 3:
        print("Uso: python ods_to_csv.py arquivo.ods 'Nome da planilha'")
        sys.exit(1)

    ods_to_csv(sys.argv[1], sys.argv[2])
