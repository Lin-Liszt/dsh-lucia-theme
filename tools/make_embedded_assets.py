"""Encode the small artworks that live inline in the Client bundle."""
from pathlib import Path
import base64
import io
import json

from PIL import Image

ROOT = Path(__file__).resolve().parent
ART = ROOT / "artwork"
PREV = ROOT / "previews"
OUT = ROOT / "embedded-uris.json"


def webp(image: Image.Image, size: tuple[int, int] | None = None, quality: int = 90) -> str:
    im = image.convert("RGBA")
    if size is not None:
        im = im.resize(size, Image.Resampling.LANCZOS)
    buf = io.BytesIO()
    im.save(buf, format="WEBP", quality=quality, method=6)
    return "data:image/webp;base64," + base64.b64encode(buf.getvalue()).decode("ascii")


def png(image: Image.Image, size: tuple[int, int] | None = None) -> str:
    im = image.convert("RGBA")
    if size is not None:
        im = im.resize(size, Image.Resampling.LANCZOS)
    buf = io.BytesIO()
    im.save(buf, format="PNG", optimize=True)
    return "data:image/png;base64," + base64.b64encode(buf.getvalue()).decode("ascii")


uris = {
    "faces": [
        webp(Image.open(PREV / "avatar-0.png"), (320, 320), 91),
        webp(Image.open(PREV / "avatar-1.png"), (320, 320), 91),
        webp(Image.open(PREV / "avatar-2.png"), (320, 320), 91),
    ],
    "mark": webp(Image.open(ART / "emblem-256.png"), (192, 192), 92),
    "brand": webp(Image.open(ART / "wordmark-768.png"), (480, 120), 91),
    "head": webp(Image.open(ART / "icon-512.png"), (256, 256), 90),
    "wordmark": webp(Image.open(ART / "wordmark-768.png"), (480, 120), 91),
    "floppy": png(Image.open(ART / "new-session-64.png")),
    "new_session": png(Image.open(ART / "new-session-64.png")),
    "hero_face": webp(Image.open(PREV / "avatar-0.png"), (256, 256), 88),
}
OUT.write_text(json.dumps(uris, ensure_ascii=False, indent=2), encoding="utf-8")
for key, value in uris.items():
    if isinstance(value, list):
        print(key, [len(v) for v in value])
    else:
        print(key, len(value))
