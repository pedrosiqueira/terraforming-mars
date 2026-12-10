@'
from pathlib import Path
from PIL import Image, ImageOps

origem = Path("tmp_banners_preludios")
destino = Path("imgs/banner")
EXTS = (".png", ".jpg", ".jpeg", ".webp", ".svg", ".gif")

for p in sorted(origem.iterdir()):
    if not p.is_file() or p.suffix.lower() not in (".png", ".jpg", ".jpeg", ".webp"):
        continue
    cid = p.stem
    with Image.open(p) as raw:
        im = ImageOps.exif_transpose(raw).convert("RGB")
    w, h = im.size
    ratio = 3 / 4
    if w / h > ratio + 1e-4:
        cw = int(round(h * ratio))
        im = im.crop(((w - cw) // 2, 0, (w - cw) // 2 + cw, h))
    elif w / h < ratio - 1e-4:
        ch = int(round(w / ratio))
        im = im.crop((0, (h - ch) // 2, w, (h - ch) // 2 + ch))
    out = destino / f"{cid}.webp"
    im.resize((360, 480), Image.Resampling.LANCZOS).save(out, "WEBP", quality=82, method=6)
    for ext in EXTS:
        antigo = destino / f"{cid}{ext}"
        if antigo != out and antigo.is_file():
            antigo.unlink()
    print(f"{out.name}: {out.stat().st_size / 1024:.1f} KB")
'@ | py -; py gerar_cartas.py