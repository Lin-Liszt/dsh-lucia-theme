from pathlib import Path
import sys

sys.path.insert(0, str(Path(__file__).resolve().parent / "pylibs"))
import numpy as np
from PIL import Image, ImageDraw, ImageFont
from scipy import ndimage

SRC = Path(r"D:\Users\ASUS\Desktop\记录\露西亚UI制作\侧边栏\露西亚竖版.png")
rgb = np.asarray(Image.open(SRC).convert("RGB")).astype(np.int16)
mn = rgb.min(axis=2)
mx = rgb.max(axis=2)
near = (mn > 228) & ((mx - mn) < 24)
labels, count = ndimage.label(near)
objs = ndimage.find_objects(labels)
rows = []
for i, sl in enumerate(objs, start=1):
    if sl is None:
        continue
    a = int((labels[sl] == i).sum())
    if a < 500:
        continue
    ys, xs = sl
    p = rgb[sl][labels[sl] == i]
    luminance = p.mean(axis=1)
    rows.append((a, i, (ys.start, ys.stop, xs.start, xs.stop), float(luminance.mean()), float(luminance.std()), float((luminance > 247).mean())))
rows.sort(reverse=True)
for a, i, box, mean, std, pure in rows[:30]:
    print(f"area={a:7d} id={i:3d} box={box} mean={mean:.1f} std={std:.1f} pure={pure:.2f}")

vis = Image.open(SRC).convert("RGB").resize((768, 1365))
d = ImageDraw.Draw(vis)
for rank, (a, i, box, mean, std, pure) in enumerate(rows[:20]):
    y0, y1, x0, x1 = box
    sx, sy = 768 / 1152, 1365 / 2048
    color = (255, 60, 60) if pure > 0.8 else (60, 220, 100) if pure > 0.5 else (60, 120, 255)
    d.ellipse((x0*sx, y0*sy, x1*sx, y1*sy), outline=color, width=2)
    d.text((x0*sx + 3, y0*sy + 2), f"{i}", fill=color, stroke_width=2, stroke_fill=(0,0,0))
vis.save(Path(__file__).resolve().parent / "previews" / "portrait-components.jpg", quality=90)
