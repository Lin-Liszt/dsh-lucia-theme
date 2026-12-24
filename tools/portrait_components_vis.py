from pathlib import Path
import sys

sys.path.insert(0, str(Path(__file__).resolve().parent / "pylibs"))
import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage

SRC = Path(r"D:\Users\ASUS\Desktop\记录\露西亚UI制作\侧边栏\露西亚竖版.png")
im = Image.open(SRC).convert("RGB")
rgb = np.asarray(im).astype(np.int16)
mn = rgb.min(axis=2)
mx = rgb.max(axis=2)
near = (mn > 228) & ((mx - mn) < 24)
labels, count = ndimage.label(near)
title = Image.new("RGB", (4 * 320, 3 * 320), (20, 8, 12))
d = ImageDraw.Draw(title)
ids = [1, 2110, 1654, 1686, 308, 1746, 2941, 840, 733, 1703, 1098, 89]
for k, i in enumerate(ids):
    ys, xs = np.where(labels == i)
    y0, y1, x0, x1 = ys.min(), ys.max() + 1, xs.min(), xs.max() + 1
    # Give a little context around the region, normalised to a square.
    pad = max(y1 - y0, x1 - x0) // 4
    y0, y1 = max(0, y0 - pad), min(labels.shape[0], y1 + pad)
    x0, x1 = max(0, x0 - pad), min(labels.shape[1], x1 + pad)
    tile = im.crop((x0, y0, x1, y1)).convert("RGBA")
    mask = (labels[y0:y1, x0:x1] == i)
    red = Image.new("RGBA", tile.size, (255, 50, 70, 0))
    red.putalpha(Image.fromarray((mask * 130).astype(np.uint8)))
    tile.alpha_composite(red)
    tile.thumbnail((310, 275))
    bx = (k % 4) * 320 + 5
    by = (k // 4) * 320 + 30
    title.paste(tile.convert("RGB"), (bx, by))
    d.text((bx, by - 22), f"id{i} bbox=({y0}:{y1},{x0}:{x1})", fill=(255, 225, 230))
out = Path(__file__).resolve().parent / "previews" / "portrait-label-montage.jpg"
title.save(out, quality=90)
