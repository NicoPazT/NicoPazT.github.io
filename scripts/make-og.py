"""Generate the Open Graph images (1200x630) for each language.

Run from the project root: python -I scripts/make-og.py
Output: public/og/og-es.png, public/og/og-en.png and public/og/profile.jpg.
Provenance: drawn with Pillow from the project's own fonts (public/fonts/ and the
@fontsource/chivo-mono dependency, so run npm install first) and profile photo.
"""
from PIL import Image, ImageDraw, ImageFont

SANS = "public/fonts/atkinson-hyperlegible-next-latin.woff2"
# Chivo Mono 400, the same face and weight as the dates on the site (the .woff;
# Pillow reads it as "Chivo Mono Regular").
MONO = "node_modules/@fontsource/chivo-mono/files/chivo-mono-latin-400-normal.woff"
BG = (20, 26, 34)
GRID = (36, 45, 56)
TEXT = (238, 241, 245)
MUTED = (178, 186, 198)
OCHRE = (230, 189, 106)

HEAD = {
    "es": ["Ingeniero de Software", "Ingeniero Civil Informático", "Magíster en Ciencias de la Ingeniería Informática"],
    "en": ["Software Engineer", "Computer Science Engineer", "M.Sc. in Engineering Sciences"],
}


def font(path, size, weight):
    f = ImageFont.truetype(path, size)
    try:
        f.set_variation_by_axes([weight])
    except Exception:
        pass
    return f


photo = Image.open("src/assets/profile.jpg").convert("RGB")
photo.resize((600, 600), Image.LANCZOS).save("public/og/profile.jpg", quality=85, optimize=True)

for lang, lines in HEAD.items():
    im = Image.new("RGB", (1200, 630), BG)
    d = ImageDraw.Draw(im)
    for x in range(0, 1200, 30):
        d.line([(x, 0), (x, 630)], fill=GRID)
    for y in range(0, 630, 30):
        d.line([(0, y), (1200, y)], fill=GRID)
    side = 330
    p = photo.resize((side, side), Image.LANCZOS)
    px, py = 1200 - 80 - side, (630 - side) // 2
    im.paste(p, (px, py))
    d.rectangle([px - 1, py - 1, px + side, py + side], outline=(90, 102, 118))
    d.text((80, 150), "Nicolás Paz Tralma", font=font(SANS, 64, 700), fill=TEXT)
    d.line([(80, 250), (80, 250 + 3 * 46 - 10)], fill=OCHRE, width=3)
    for i, line in enumerate(lines):
        d.text((100, 250 + i * 46), line, font=font(SANS, 30 if i < 2 else 25, 600), fill=TEXT if i < 2 else MUTED)
    d.text((80, 480), "nicopazt.github.io", font=font(MONO, 26, 400), fill=OCHRE)
    im.save(f"public/og/og-{lang}.png", optimize=True)
    print("wrote", lang)
