"""Render the SVG artwork and derive all PNG sizes used by the theme."""
from pathlib import Path
import subprocess

from PIL import Image, ImageDraw

ROOT = Path(__file__).resolve().parent
ART = ROOT / "artwork"
EDGE = Path(r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe")
PROFILE = ROOT / "_edge-profile"
PROFILE.mkdir(exist_ok=True)


def shot(svg: str, output: str, width: int, height: int) -> None:
    subprocess.run(
        [
            str(EDGE),
            "--headless=new",
            "--disable-gpu",
            "--hide-scrollbars",
            "--no-sandbox",
            f"--user-data-dir={PROFILE}",
            f"--window-size={width},{height}",
            "--default-background-color=00000000",
            f"--screenshot={ART / (output + '.png')}",
            (ART / svg).as_uri(),
        ],
        stdout=subprocess.DEVNULL,
        stderr=subprocess.DEVNULL,
        timeout=60,
    )


# The small icon is authored at 64 units, so re-render it at 512 before
# leaving the 128/64px bitmaps to the resampler.
small = (ART / "new-session-icon.svg").read_text(encoding="utf-8")
(ART / "new-session-icon-large.svg").write_text(
    small.replace('width="64" height="64"', 'width="512" height="512"'),
    encoding="utf-8",
)
shot("new-session-icon-large.svg", "new-session-512", 512, 512)
large = Image.open(ART / "new-session-512.png").convert("RGBA")
for size in (128, 64, 48, 32):
    large.resize((size, size), Image.Resampling.LANCZOS).save(ART / f"new-session-{size}.png")

shot("emblem.svg", "emblem-512", 512, 512)
shot("wordmark.svg", "wordmark-768", 768, 192)

# The plugin-entry icon is the user's chosen "Snow" avatar, not the ring emblem.
# Keep the old rounded-square plate radius and a thin rose-gold rim.
avatar = Image.open(ROOT / "previews" / "avatar-0.png").convert("RGBA").resize(
    (512, 512), Image.Resampling.LANCZOS
)
mask = Image.new("L", (512, 512), 0)
ImageDraw.Draw(mask).rounded_rectangle((0, 0, 511, 511), radius=100, fill=255)
icon = Image.new("RGBA", (512, 512), (0, 0, 0, 0))
icon.paste(avatar, (0, 0), mask)
ImageDraw.Draw(icon).rounded_rectangle(
    (1, 1, 510, 510), radius=99, outline=(216, 165, 160, 220), width=2
)
icon.save(ART / "icon-512.png")

Image.open(ART / "icon-512.png").convert("RGBA").resize((256, 256), Image.Resampling.LANCZOS).save(
    ROOT.parent / "icon.png"
)
Image.open(ART / "emblem-512.png").convert("RGBA").save(ART / "emblem-256.png")
print("artwork rendered")
