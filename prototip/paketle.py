"""Çevrimdışı kullanılabilen tek HTML dosyasını ZIP içinde paketler."""
import base64
import json
from pathlib import Path
from zipfile import ZIP_DEFLATED, ZipFile

root = Path(__file__).resolve().parent
html = (root / "index.html").read_text(encoding="utf8")
media = {}
for folder, ext, mime in [
    ("ana", "png", "image/png"),
    ("ana", "webp", "image/webp"),
    ("dekor", "webp", "image/webp"),
    ("kukla", "webp", "image/webp"),
    ("ses", "ogg", "audio/ogg"),
]:
    for item in sorted((root / folder).glob("*." + ext)):
        encoded = base64.b64encode(item.read_bytes()).decode("ascii")
        media[f"{folder}/{item.name}"] = f"data:{mime};base64,{encoded}"
css = (root / "perde.css").read_text(encoding="utf8")
html = html.replace('<link rel="stylesheet" href="perde.css">', f"<style>{css}</style>")
html = html.replace("</head>", "<script>window.mediaFiles=" + json.dumps(media) + ";</script></head>")
for name in ("secim.js", "perde.js", "oyun.js"):
    code = (root / name).read_text(encoding="utf8")
    html = html.replace(f'<script src="{name}"></script>', f"<script>{code}</script>")
with ZipFile(root / "Golge-Perdesi-1453.zip", "w", compression=ZIP_DEFLATED) as bundle:
    bundle.writestr("Golge-Perdesi-1453.html", html)
