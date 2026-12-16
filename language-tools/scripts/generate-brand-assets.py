"""Regenerate the flat PNG brand assets from the BaatBaaki palette.

The release includes the generated PNGs; the website build does not need Pillow.
"""
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parents[1] / "src"
BLUE = "#2464a5"
INK = "#202b39"
MUTED = "#3d5874"
FONT = "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"
BOLD = "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"


def mark(size: int) -> Image.Image:
    scale = 4
    image = Image.new("RGBA", (size * scale, size * scale), (0, 0, 0, 0))
    draw = ImageDraw.Draw(image)
    draw.rounded_rectangle((0, 0, size * scale - 1, size * scale - 1), radius=round(size * scale * .19), fill=BLUE)
    font = ImageFont.truetype(BOLD, round(size * scale * .70))
    box = draw.textbbox((0, 0), "B", font=font)
    x = (size * scale - (box[2] - box[0])) / 2 - box[0]
    y = (size * scale - (box[3] - box[1])) / 2 - box[1] - size * scale * .01
    draw.text((round(x), round(y)), "B", font=font, fill="white")
    return image.resize((size, size), Image.Resampling.LANCZOS)


mark(96).save(ROOT / "favicon-96.png")
mark(180).save(ROOT / "apple-touch-icon.png")

image = Image.new("RGB", (1200, 630), "white")
draw = ImageDraw.Draw(image)
draw.rectangle((0, 0, 1199, 11), fill=BLUE)
draw.rectangle((0, 618, 1199, 629), fill="#eaf4ff")
icon = mark(168)
image.paste(icon, (86, 230), icon)
draw.text((296, 228), "BaatBaaki", font=ImageFont.truetype(BOLD, 88), fill=BLUE)
draw.text((301, 335), "Hindi & Punjabi Font Converters", font=ImageFont.truetype(FONT, 36), fill=MUTED)
draw.text((301, 398), "Kruti Dev  |  DevLys  |  Asees  |  Anmol Lipi", font=ImageFont.truetype(FONT, 26), fill=INK)
image.save(ROOT / "og-image.png", optimize=True)
