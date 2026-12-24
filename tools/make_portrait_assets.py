"""Create the sidebar portrait crop and the three built-in Lucia avatars.

The supplied vertical portrait is a white-page ink illustration.  Rather than
trying to key white fabric off a white page (which creates holes in the jumper
and hair), the theme feathers and tone-blends the rectangle into the deep-wine
sidebar in CSS.  One built-in avatar is a direct crop of that portrait
(雪绒 · 原画).  The other two (晨光 · 元气 / 星愿 · 比心) are head crops from
the two extra supplied photos in the user's 头像 folder.
"""
from pathlib import Path

import numpy as np
from PIL import Image, ImageEnhance

ROOT = Path(__file__).resolve().parents[2]
THEME = ROOT / "lucia-theme"
SRC = Path(r"D:\Users\ASUS\Desktop\记录\露西亚UI制作\侧边栏\露西亚竖版.png")
PREVIEW = THEME / "tools" / "previews"
PREVIEW.mkdir(parents=True, exist_ok=True)
ASSETS = THEME / "assets"

im = Image.open(SRC).convert("RGB")

# Drop the blank page above and below the drawing, not the drawing itself.
side = im.crop((0, 300, 1152, 1735))
side.save(ASSETS / "side-figure.png", optimize=True)
preview = Image.new("RGB", side.size, (26, 11, 16))
# a simple preview of the crop without pretending it is a finished composite
preview.paste(side, (0, 0))
preview.save(PREVIEW / "side-figure-crop.jpg", quality=92)

def tone(piece: Image.Image, name: str) -> Image.Image:
    rgb = piece.convert("RGB")
    if name == "crimson":
        r, g, b = rgb.split()
        r = r.point(lambda v: min(255, int(v * 1.07 + 3)))
        g = g.point(lambda v: int(v * 0.96))
        b = b.point(lambda v: int(v * 0.93))
        rgb = Image.merge("RGB", (r, g, b))
        rgb = ImageEnhance.Contrast(rgb).enhance(1.07)
        rgb = ImageEnhance.Color(rgb).enhance(1.12)
    elif name == "vow":
        gray = rgb.convert("L")
        gray = ImageEnhance.Contrast(gray).enhance(1.16)
        gradient = np.zeros((256, 1, 3), dtype=np.uint8)
        for x in range(256):
            if x < 110:
                t = x / 110
                gradient[x, 0] = (
                    int(26 + (106 - 26) * t),
                    int(11 + (37 - 11) * t),
                    int(16 + (44 - 16) * t),
                )
            else:
                t = (x - 110) / 145
                gradient[x, 0] = (
                    int(106 + (255 - 106) * t),
                    int(37 + (224 - 37) * t),
                    int(44 + (218 - 44) * t),
                )
        mapped = gradient[:, 0, :][np.asarray(gray)]
        mapped = Image.fromarray(mapped, "RGB")
        rgb = Image.blend(rgb, mapped, 0.82)
    return rgb

boxes = [
    (304, 470, 926, 1092),   # full face, scarf and fingers
]
grades = ["none"]
for idx, (box, grade) in enumerate(zip(boxes, grades)):
    piece = im.crop(box).resize((512, 512), Image.Resampling.LANCZOS)
    av = tone(piece, grade)
    av.save(PREVIEW / f"avatar-{idx}.png")
    av.save(PREVIEW / f"avatar-{idx}-wine.jpg", quality=92)

extra_dir = Path(r"D:\Users\ASUS\Desktop\记录\露西亚UI制作\头像")
extras = [
    ("36D97C609A81DD661AAA5EB3C1B7DBB0.png", (150, 1050, 750, 1650)),  # arm raised, bright smile
    ("E76340F979E1F84A6E20A8ABC82B9806.png", (150, 1080, 750, 1680)),  # hands making a heart above her head
]
for idx, (filename, box) in enumerate(extras, start=1):
    photo = Image.open(extra_dir / filename).convert("RGB")
    photo.crop(box).resize((512, 512), Image.Resampling.LANCZOS).save(PREVIEW / f"avatar-{idx}.png")

print("side figure", side.size, "avatars", 512)
