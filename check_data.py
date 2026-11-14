import json
import re
import sys
import io

sys.stdout = io.TextIOWrapper(sys.stdout.buffer, encoding="utf-8", errors="replace")

h = open("cartas.html", encoding="utf-8").read()
m = re.search(r"/\* @CARTAS@ \*/(.*?);[ \t]*\r?\n", h, re.DOTALL)
data = json.loads(m.group(1))
print("total:", len(data))
for c in data[:3]:
    print(repr(c)[:300])
validos = [c for c in data if c.get("id") and c.get("title")]
print("validos:", len(validos))
if validos:
    print("primeiro valido:", repr(validos[0])[:300])
