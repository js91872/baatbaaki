"""Regenerate source brand images; published builds use the committed assets."""
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.boundsPen import BoundsPen

ROOT = Path(__file__).resolve().parents[1] / 'src'
BLUE = '#2464a5'
INK = '#202b39'
MUTED = '#3d5874'
FONT = '/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf'
BOLD = '/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'
DEV = '/usr/share/fonts/truetype/noto/NotoSansDevanagari-Bold.ttf'
GUR = '/usr/share/fonts/truetype/noto/NotoSansGurmukhi-Bold.ttf'


def glyph_path(font_path, char, cx, cy, max_width=35, max_height=51):
    font = TTFont(font_path)
    glyph_set = font.getGlyphSet()
    glyph = glyph_set[font.getBestCmap()[ord(char)]]
    bounds = BoundsPen(glyph_set)
    glyph.draw(bounds)
    x0, y0, x1, y1 = bounds.bounds
    scale = min(max_width / (x1 - x0), max_height / (y1 - y0))
    pen = SVGPathPen(glyph_set)
    glyph.draw(pen)
    return f'<path fill="#fff" d="{pen.getCommands()}" transform="translate({cx} {cy}) scale({scale:.6f} {-scale:.6f}) translate({-(x0+x1)/2:.3f} {-(y0+y1)/2:.3f})"/>'


def mark_svg(size=96):
    return ('<rect x="0" y="0" width="96" height="96" rx="18" fill="'+BLUE+'"/>'
            +glyph_path(DEV,'अ',26,49)+glyph_path(GUR,'ਅ',70,49)
            +'<path d="M48 20v56" stroke="#eaf4ff" stroke-width="2"/>')

favicon = f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96" role="img" aria-label="Hindi and Punjabi"><title>Hindi and Punjabi</title>{mark_svg()}</svg>'
(ROOT/'favicon.svg').write_text(favicon)
logo = (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 555 112" role="img" aria-labelledby="title desc">'
        '<title id="title">BaatBaaki</title><desc id="desc">Hindi and Punjabi Font Converters</desc>'
        f'<g transform="translate(4 8)">{mark_svg()}</g>'
        '<text x="118" y="64" font-family="Arial,Helvetica,sans-serif" font-size="58" font-weight="700" fill="#215b95">BaatBaaki</text>'
        '<text x="120" y="93" font-family="Arial,Helvetica,sans-serif" font-size="21" fill="#3d5874">Hindi &amp; Punjabi Font Converters</text></svg>')
(ROOT/'logo.svg').write_text(logo)


def raster_mark(size):
    scale = 4
    w = 96 * scale
    im = Image.new('RGBA', (w,w), (0,0,0,0))
    d = ImageDraw.Draw(im)
    d.rounded_rectangle((0,0,w-1,w-1),radius=18*scale,fill=BLUE)
    for char,path,cx in [('अ',DEV,26),('ਅ',GUR,70)]:
        f = ImageFont.truetype(path, 52*scale)
        box = d.textbbox((0,0),char,font=f)
        x = cx*scale-(box[2]-box[0])/2-box[0]
        y = 49*scale-(box[3]-box[1])/2-box[1]
        d.text((round(x),round(y)),char,font=f,fill='white')
    d.line((48*scale,20*scale,48*scale,76*scale),fill='#eaf4ff',width=2*scale)
    return im.resize((size,size),Image.Resampling.LANCZOS)

raster_mark(96).save(ROOT/'favicon-96.png')
raster_mark(180).save(ROOT/'apple-touch-icon.png')
image = Image.new('RGB',(1200,630),'white')
d = ImageDraw.Draw(image)
d.rectangle((0,0,1199,11),fill=BLUE)
d.rectangle((0,618,1199,629),fill='#eaf4ff')
icon = raster_mark(168)
image.paste(icon,(86,230),icon)
d.text((296,228),'BaatBaaki',font=ImageFont.truetype(BOLD,88),fill=BLUE)
d.text((301,335),'Hindi & Punjabi Font Converters',font=ImageFont.truetype(FONT,36),fill=MUTED)
d.text((301,398),'Kruti Dev  |  DevLys  |  Asees  |  Anmol Lipi',font=ImageFont.truetype(FONT,26),fill=INK)
image.save(ROOT/'og-image.png',optimize=True)
