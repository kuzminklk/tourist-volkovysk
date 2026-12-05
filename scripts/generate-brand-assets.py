#!/usr/bin/env python3
"""
Generate brand icons (`public/favicon.svg`, `public/icon.png`, `public/apple-icon.png`)
and per-locale Open Graph preview cards (`public/og/{ru,be,en}.png`).
"""

from __future__ import annotations

from pathlib import Path
from PIL import Image, ImageDraw, ImageEnhance, ImageFilter, ImageFont

ROOT = Path(__file__).resolve().parent.parent
PUBLIC = ROOT / "public"
OG_DIR = PUBLIC / "og"
HERO_IMG = PUBLIC / "images" / "places" / "st-wenceslaus-church-1200.jpg"

SERIF_FONT = "/usr/share/fonts/truetype/noto/NotoSerifDisplay-Bold.ttf"
SANS_FONT = "/usr/share/fonts/truetype/noto/NotoSans-Bold.ttf"
MONO_FONT = "/usr/share/fonts/truetype/dejavu/DejaVuSansMono-Bold.ttf"

FAVICON_SVG = """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none">
  <rect width="64" height="64" rx="12" fill="#16231F"/>
  <rect x="4" y="4" width="56" height="56" rx="9" stroke="#F6F2EA" stroke-opacity="0.24" stroke-width="1.5"/>
  <circle cx="32" cy="32" r="20" stroke="#1A6B72" stroke-width="1.5" stroke-dasharray="3 3"/>
  <path d="M32 7L34.5 14H29.5L32 7Z" fill="#1A6B72"/>
  <path d="M21 43L23 27L28.5 19L30.5 25.5L35 25.5L37 19L42.5 27L44.5 43L37.5 39L32 46L26.5 39L21 43Z" fill="#F6F2EA"/>
  <circle cx="28.5" cy="31" r="1.6" fill="#16231F"/>
  <circle cx="36.5" cy="31" r="1.6" fill="#16231F"/>
  <path d="M30.5 36.5L32.5 39L34.5 36.5H30.5Z" fill="#1A6B72"/>
</svg>
"""

OG_COPY = {
    "ru": {
        "eyebrow": "53.1561° N · 24.4514° E · ОСНОВАН В 1005 Г.",
        "title": "Туристический Волковыск",
        "subtitle": "Интерактивная карта, памятники истории и маршруты региона",
        "footer": "СОЦИАЛЬНЫЙ ПУТЕВОДИТЕЛЬ · ЦИФРОВАЯ БЕЛАРУСЬ",
    },
    "be": {
        "eyebrow": "53.1561° N · 24.4514° E · ЗГАДАНЫ Ў 1005 Г.",
        "title": "Турыстычны Ваўкавыск",
        "subtitle": "Інтэрактыўная карта, гістарычныя мясціны і маршруты краю",
        "footer": "САЦЫЯЛЬНЫ ДАВЕДНІК · ЦЫФРАВАЯ БЕЛАРУСЬ",
    },
    "en": {
        "eyebrow": "53.1561° N · 24.4514° E · FOUNDED 1005",
        "title": "Tourist Volkovysk",
        "subtitle": "Interactive historical map, landmarks and curated regional routes",
        "footer": "SOCIAL HERITAGE GUIDE · DIGITAL BELARUS",
    },
}


def draw_emblem_png(size: int, dest: Path) -> None:
    img = Image.new("RGBA", (size, size), (22, 35, 31, 255))
    draw = ImageDraw.Draw(img)
    s = size / 64.0
    draw.rounded_rectangle(
        [4 * s, 4 * s, 60 * s, 60 * s],
        radius=9 * s,
        outline=(246, 242, 234, 70),
        width=max(2, round(1.5 * s)),
    )
    draw.ellipse(
        [12 * s, 12 * s, 52 * s, 52 * s],
        outline=(26, 107, 114, 220),
        width=max(2, round(1.8 * s)),
    )
    draw.polygon([(32 * s, 7 * s), (35 * s, 14 * s), (29 * s, 14 * s)], fill=(26, 107, 114, 255))
    wolf = [
        (21 * s, 43 * s),
        (23 * s, 27 * s),
        (28.5 * s, 19 * s),
        (30.5 * s, 25.5 * s),
        (35 * s, 25.5 * s),
        (37 * s, 19 * s),
        (42.5 * s, 27 * s),
        (44.5 * s, 43 * s),
        (37.5 * s, 39 * s),
        (32 * s, 46 * s),
        (26.5 * s, 39 * s),
    ]
    draw.polygon(wolf, fill=(246, 242, 234, 255))
    r_eye = max(2, round(1.7 * s))
    for ex in (28.5 * s, 36.5 * s):
        draw.ellipse([ex - r_eye, 31 * s - r_eye, ex + r_eye, 31 * s + r_eye], fill=(22, 35, 31, 255))
    draw.polygon([(30.5 * s, 36.5 * s), (32.5 * s, 39 * s), (34.5 * s, 36.5 * s)], fill=(26, 107, 114, 255))
    img.save(dest, "PNG")


def generate_og_card(locale: str, copy: dict[str, str]) -> None:
    w, h = 1200, 630
    if HERO_IMG.exists():
        bg = Image.open(HERO_IMG).convert("RGB").resize((w, h), Image.Resampling.LANCZOS)
        bg = bg.filter(ImageFilter.GaussianBlur(radius=1.5))
        bg = ImageEnhance.Brightness(bg).enhance(0.42)
        bg = ImageEnhance.Color(bg).enhance(0.75)
    else:
        bg = Image.new("RGB", (w, h), (22, 35, 31))

    overlay = Image.new("RGBA", (w, h), (22, 35, 31, 145))
    canvas = Image.alpha_composite(bg.convert("RGBA"), overlay)
    draw = ImageDraw.Draw(canvas)

    # Frame border and mineral teal accent bar
    draw.rectangle([40, 40, w - 40, h - 40], outline=(246, 242, 234, 70), width=2)
    draw.rectangle([72, 92, 164, 98], fill=(26, 107, 114, 255))

    font_mono = ImageFont.truetype(MONO_FONT, 22)
    font_title = ImageFont.truetype(SERIF_FONT, 72)
    font_sub = ImageFont.truetype(SANS_FONT, 28)
    font_foot = ImageFont.truetype(MONO_FONT, 20)

    draw.text((72, 122), copy["eyebrow"], font=font_mono, fill=(215, 234, 235, 255))
    draw.text((72, 195), copy["title"], font=font_title, fill=(246, 242, 234, 255))
    draw.text((72, 305), copy["subtitle"], font=font_sub, fill=(216, 224, 219, 255))

    draw.line([(72, h - 115), (w - 72, h - 115)], fill=(246, 242, 234, 55), width=1)
    draw.text((72, h - 92), copy["footer"], font=font_foot, fill=(183, 194, 188, 255))

    OG_DIR.mkdir(parents=True, exist_ok=True)
    canvas.convert("RGB").save(OG_DIR / f"{locale}.png", "PNG", optimize=True)


def main() -> None:
    PUBLIC.mkdir(parents=True, exist_ok=True)
    (PUBLIC / "favicon.svg").write_text(FAVICON_SVG, encoding="utf-8")
    draw_emblem_png(512, PUBLIC / "icon.png")
    draw_emblem_png(180, PUBLIC / "apple-icon.png")
    for locale, copy in OG_COPY.items():
        generate_og_card(locale, copy)
    print("Generated favicon.svg, icon.png, apple-icon.png, and public/og/{ru,be,en}.png")


if __name__ == "__main__":
    main()
