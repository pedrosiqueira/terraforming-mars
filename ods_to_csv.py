import sys
import csv
from odf.opendocument import load
from odf.table import Table, TableRow, TableCell
from odf.text import P


def get_cell_value(cell):
    paragraphs = cell.getElementsByType(P)
    return "\n".join(
        "".join(
            str(node) if isinstance(node, str) else ""
            for node in paragraph.childNodes
        )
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

                    paragraphs = cell.getElementsByType(P)
                    if paragraphs:
                        value = "\n".join(
                            "".join(
                                str(n.data) if n.nodeType == n.TEXT_NODE else ""
                                for n in p.childNodes
                            )
                            for p in paragraphs
                        )

                    values.extend([value] * repeat)

            writer.writerow(values)

    print(f"Arquivo gerado: {output_file}")


if __name__ == "__main__":
    if len(sys.argv) != 3:
        print("Uso: python ods_to_csv.py arquivo.ods 'Nome da planilha'")
        sys.exit(1)

    ods_to_csv(sys.argv[1], sys.argv[2])
