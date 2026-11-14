import subprocess
import sys
import io
import re

sys.stdout = io.TextIOWrapper(sys.stdout.buffer, encoding="utf-8", errors="replace")

EXE = r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe"
URL = "file:///D:/MEGA/coisas/games/terraforming%20mars/personalizado/cartas.html?only=002"

r = subprocess.run(
    [EXE, "--headless=new", "--disable-gpu", "--dump-dom", URL],
    capture_output=True, timeout=90,
)
dom = r.stdout.decode("utf-8", errors="replace")
m = re.search(r"<title>(.*?)</title>", dom, re.DOTALL)
print("TITLE:", m.group(1) if m else "(padrao)")
print('cards:', dom.count('class="card"'))
