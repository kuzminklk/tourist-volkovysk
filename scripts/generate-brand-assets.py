#!/usr/bin/env python3
"""
Generate brand icons (`public/favicon.svg`, `public/icon.png`, `public/apple-icon.png`),
deterministic paper-grain tile (`public/brand/grain.png`), and per-locale Open Graph
preview cards (`public/og/{ru,be,en}.png`) in the CANTO archival atlas aesthetic.
"""

from __future__ import annotations

import random
from pathlib import Path
from PIL import Image, ImageDraw, ImageEnhance, ImageFilter, ImageFont

ROOT = Path(__file__).resolve().parent.parent
PUBLIC = ROOT / "public"
OG_DIR = PUBLIC / "og"
BRAND_DIR = PUBLIC / "brand"
HERO_IMG = PUBLIC / "images" / "places" / "hero-volkovysk-1800.jpg"

SERIF_FONT = "/usr/share/fonts/truetype/noto/NotoSerifDisplay-Bold.ttf"
SANS_FONT = "/usr/share/fonts/truetype/noto/NotoSans-Bold.ttf"
MONO_FONT = "/usr/share/fonts/truetype/dejavu/DejaVuSansMono-Bold.ttf"

FAVICON_SVG = """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none">
  <rect width="64" height="64" fill="#111916"/>
  <rect x="4" y="4" width="56" height="56" stroke="#F5F1E9" stroke-opacity="0.26" stroke-width="1.25"/>
  <circle cx="32" cy="32" r="20" stroke="#2A8C92" stroke-width="1.25" stroke-dasharray="2.5 3"/>
  <path d="M32 7L34.5 14H29.5L32 7Z" fill="#2A8C92"/>
  <path d="M21 43L23 27L28.5 19L30.5 25.5L35 25.5L37 19L42.5 27L44.5 43L37.5 39L32 46L26.5 39L21 43Z" fill="#F5F1E9"/>
  <circle cx="28.5" cy="31" r="1.6" fill="#111916"/>
  <circle cx="36.5" cy="31" r="1.6" fill="#111916"/>
  <path d="M30.5 36.5L32.5 39L34.5 36.5H30.5Z" fill="#2A8C92"/>
</svg>
"""

OG_COPY = {
    "ru": {
        "eyebrow": "53.1561° N · 24.4514° E · АТЛАС ВОЛКОВЫССКОГО КРАЯ",
        "title": "ТУРИСТИЧЕСКИЙ ВОЛКОВЫСК",
        "subtitle": "20 памятников истории и природы · 4 маршрута · интерактивная карта",
        "footer": "СОЦИАЛЬНЫЙ ПУТЕВОДИТЕЛЬ · ЦИФРОВАЯ БЕЛАРУСЬ",
    },
    "be": {
        "eyebrow": "53.1561° N · 24.4514° E · АТЛАС ВАЎКАВЫСКАГА КРАЮ",
        "title": "ТУРЫСТЫЧНЫ ВАЎКАВЫСК",
        "subtitle": "20 помнікаў гісторыі і прыроды · 4 маршруты · інтэрактыўная карта",
        "footer": "САЦЫЯЛЬНЫ ДАВЕДНІК · ЦЫФРАВАЯ БЕЛАРУСЬ",
    },
    "en": {
        "eyebrow": "53.1561° N · 24.4514° E · REGIONAL HERITAGE ATLAS",
        "title": "TOURIST VOLKOVYSK",
        "subtitle": "20 historical & nature landmarks · 4 curated routes · interactive map",
        "footer": "SOCIAL HERITAGE GUIDE · DIGITAL BELARUS",
    },
}


def draw_emblem_png(size: int, dest: Path) -> None:
    img = Image.new("RGBA", (size, size), (17, 25, 22, 255))
    draw = ImageDraw.Draw(img)
    s = size / 64.0
    draw.rectangle(
        [4 * s, 4 * s, 60 * s, 60 * s],
        outline=(245, 241, 233, 72),
        width=max(2, round(1.25 * s)),
    )
    draw.ellipse(
        [12 * s, 12 * s, 52 * s, 52 * s],
        outline=(42, 140, 146, 225),
        width=max(2, round(1.6 * s)),
    )
    draw.polygon([(32 * s, 7 * s), (35 * s, 14 * s), (29 * s, 14 * s)], fill=(42, 140, 146, 255))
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
    draw.polygon(wolf, fill=(245, 241, 233, 255))
    r_eye = max(2, round(1.7 * s))
    for ex in (28.5 * s, 36.5 * s):
        draw.ellipse([ex - r_eye, 31 * s - r_eye, ex + r_eye, 31 * s + r_eye], fill=(17, 25, 22, 255))
    draw.polygon([(30.5 * s, 36.5 * s), (32.5 * s, 39 * s), (34.5 * s, 36.5 * s)], fill=(42, 140, 146, 255))
    img.save(dest, "PNG")


def generate_grain_tile(dest: Path, size: int = 180) -> None:
    """Emit a small seamless deterministic chalk-paper grain texture."""
    rng = random.Random(1005)
    img = Image.new("RGBA", (size, size))
    pixels = []
    for _ in range(size * size):
        tone = rng.randint(0, 255)
        alpha = rng.randint(14, 46)
        pixels.append((tone, tone, tone, alpha))
    img.putdata(pixels)
    dest.parent.mkdir(parents=True, exist_ok=True)
    img.save(dest, "PNG", optimize=True)


def generate_og_card(locale: str, copy: dict[str, str]) -> None:
    w, h = 1200, 630
    if HERO_IMG.exists():
        bg = Image.open(HERO_IMG).convert("RGB").resize((w, h), Image.Resampling.LANCZOS)
        bg = bg.filter(ImageFilter.GaussianBlur(radius=1.2))
        bg = ImageEnhance.Brightness(bg).enhance(0.46)
        bg = ImageEnhance.Color(bg).enhance(0.86)
    else:
        bg = Image.new("RGB", (w, h), (17, 25, 22))

    overlay = Image.new("RGBA", (w, h), (17, 25, 22, 152))
    canvas = Image.alpha_composite(bg.convert("RGBA"), overlay)
    draw = ImageDraw.Draw(canvas)

    # Sharp architectural hairline frame (zero-radius CANTO catalogue style)
    draw.rectangle([38, 38, w - 38, h - 38], outline=(245, 241, 233, 78), width=1)
    draw.line([(72, 92), (168, 92)], fill=(42, 140, 146, 255), width=3)

    font_mono = ImageFont.truetype(MONO_FONT, 20)
    font_title = ImageFont.truetype(SERIF_FONT, 62 if locale != "en" else 70)
    font_sub = ImageFont.truetype(SANS_FONT, 25)
    font_foot = ImageFont.truetype(MONO_FONT, 18)

    draw.text((72, 118), copy["eyebrow"], font=font_mono, fill=(214, 233, 234, 255))
    draw.text((72, 206), copy["title"], font=font_title, fill=(245, 241, 233, 255))
    draw.text((72, 314), copy["subtitle"], font=font_sub, fill=(218, 224, 219, 255))

    draw.line([(72, h - 110), (w - 72, h - 110)], fill=(245, 241, 233, 62), width=1)
    draw.text((72, h - 86), copy["footer"], font=font_foot, fill=(185, 196, 190, 255))

    OG_DIR.mkdir(parents=True, exist_ok=True)
    canvas.convert("RGB").save(OG_DIR / f"{locale}.png", "PNG", optimize=True)


def main() -> None:
    PUBLIC.mkdir(parents=True, exist_ok=True)
    (PUBLIC / "favicon.svg").write_text(FAVICON_SVG, encoding="utf-8")
    draw_emblem_png(512, PUBLIC / "icon.png")
    draw_emblem_png(180, PUBLIC / "apple-icon.png")
    generate_grain_tile(BRAND_DIR / "grain.png")
    for locale, copy in OG_COPY.items():
        generate_og_card(locale, copy)
    print(
        "Generated favicon.svg, icon.png, apple-icon.png, public/brand/grain.png, and public/og/{ru,be,en}.png"
    )


if __name__ == "__main__":
    main()
