import subprocess
import sys
import io
import re

sys.stdout = io.TextIOWrapper(sys.stdout.buffer, encoding="utf-8", errors="replace")

EXE = r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe"
URL = "file:///D:/MEGA/coisas/games/terraforming%20mars/personalizado/cartas.html?only=002"

r = subprocess.run(
    [EXE, "--headless=new", "--disable-gpu", "--dump-dom",
     "--enable-logging=stderr", "--v=0", URL],
    capture_output=True, timeout=90,
)
log = r.stderr.decode("utf-8", errors="replace")
for line in log.splitlines():
    low = line.lower()
    if "syntaxerror" in low or "uncaught" in low or "console" in low:
        print(line[:600])
