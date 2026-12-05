#!/usr/bin/env python3
"""
Fetch CC-licensed regional photography from Wikimedia Commons (plus local
`@visit_volkovysk` archive crop for Shaulichy) and emit responsive WebP/JPEG
renditions under `public/images/places/` along with `docs/design/image-credits.md`.
"""

from __future__ import annotations

import json
import os
import re
import time
import urllib.parse
import urllib.request
from pathlib import Path
from PIL import Image, ImageOps

ROOT = Path(__file__).resolve().parent.parent
CACHE_DIR = ROOT / ".cache" / "commons"
IG_CACHE_DIR = ROOT / ".cache" / "ig"
OUT_DIR = ROOT / "public" / "images" / "places"
CREDITS_PATH = ROOT / "docs" / "design" / "image-credits.md"

USER_AGENT = "TouristVolkovysk/1.0 (https://github.com/kuzminklk/tourist-volkovysk; mailto:kuzminkdk@gmail.com)"

COMMONS_SOURCES: list[tuple[str, str]] = [
    ("hero-volkovysk", "File:Цэнтр Ваўкавыска 4.jpg"),
    ("swedish-hill", "File:Ваўкавыск. Шведская гара (01).jpg"),
    ("bagration-museum", "File:Ваўкавыск. Дом Баграціёна (02).jpg"),
    ("st-wenceslaus-church", "File:Касцёл Святога Вацлава. Ваўкавыск.jpg"),
    ("krasnoselsky-quarries", "File:Крэйдавыя кар'еры 1.jpg"),
    ("krasnoselsky-flint-mines", "File:Закансерваваная крэменездабыўная шахта..jpg"),
    ("hniezna-church", "File:Belarus-Hniezna-Church of Saint Michael Archangel-Southern Side-3.jpg"),
    ("shylavichy-church", "File:Belarus-Shylavichy-Church of the Holy Trinity-Front-3.jpg"),
    ("padarosk-manor", "File:Padarosk Čačot Estate 2023-06-24 5367.jpg"),
    ("kraski-manor", "File:Краскі (Ваўкавыскі раён). Сядзіба Сегеняў (02).jpg"),
    ("volpa-church", "File:Воўпа. Касцёл.jpg"),
    ("ros-estate", "File:Рось. Касцёл (01).jpg"),
]


def strip_html(raw: str) -> str:
    text = re.sub(r"<[^>]+>", "", raw or "")
    return re.sub(r"\s+", " ", text).strip()


def fetch_json(url: str) -> dict:
    req = urllib.request.Request(url, headers={"User-Agent": USER_AGENT})
    with urllib.request.urlopen(req, timeout=25) as resp:
        return json.loads(resp.read().decode("utf-8"))


def download_file(url: str, dest: Path) -> None:
    if dest.exists() and dest.stat().st_size > 10_000:
        return
    time.sleep(1.5)
    req = urllib.request.Request(url, headers={"User-Agent": USER_AGENT})
    with urllib.request.urlopen(req, timeout=30) as resp:
        data = resp.read()
    dest.parent.mkdir(parents=True, exist_ok=True)
    dest.write_bytes(data)


def emit_renditions(src_image: Image.Image, slug: str) -> None:
    img = ImageOps.exif_transpose(src_image).convert("RGB")
    OUT_DIR.mkdir(parents=True, exist_ok=True)

    full = ImageOps.fit(img, (1200, 800), method=Image.Resampling.LANCZOS, centering=(0.5, 0.45))
    thumb = ImageOps.fit(img, (640, 427), method=Image.Resampling.LANCZOS, centering=(0.5, 0.45))

    full.save(OUT_DIR / f"{slug}-1200.webp", "WEBP", quality=84, method=6)
    thumb.save(OUT_DIR / f"{slug}-640.webp", "WEBP", quality=82, method=6)
    full.save(OUT_DIR / f"{slug}-1200.jpg", "JPEG", quality=84, optimize=True, progressive=True)


def main() -> None:
    CACHE_DIR.mkdir(parents=True, exist_ok=True)
    titles = "|".join(title for _, title in COMMONS_SOURCES)
    api_url = "https://commons.wikimedia.org/w/api.php?" + urllib.parse.urlencode(
        {
            "action": "query",
            "titles": titles,
            "prop": "imageinfo",
            "iiprop": "url|size|extmetadata",
            "iiurlwidth": "1600",
            "format": "json",
        }
    )
    payload = fetch_json(api_url)
    pages_by_title: dict[str, dict] = {}
    for page in (payload.get("query") or {}).get("pages", {}).values():
        pages_by_title[page.get("title", "")] = page

    credits_rows: list[str] = []

    for slug, title in COMMONS_SOURCES:
        page = pages_by_title.get(title)
        if not page or "imageinfo" not in page:
            raise RuntimeError(f"Missing Wikimedia Commons info for {title}")
        info = page["imageinfo"][0]
        download_url = info.get("thumburl") or info.get("url")
        ext = (info.get("url", ".jpg").rsplit(".", 1)[-1] or "jpg").lower()
        cache_path = CACHE_DIR / f"{slug}.{ext}"
        print(f"Downloading {slug} <- {title} ({info.get('width')}x{info.get('height')})")
        download_file(download_url, cache_path)

        with Image.open(cache_path) as im:
            emit_renditions(im, slug)

        meta = info.get("extmetadata") or {}
        artist = strip_html((meta.get("Artist") or {}).get("value", "Wikimedia Commons contributor"))
        license_name = strip_html((meta.get("LicenseShortName") or {}).get("value", "CC BY-SA"))
        desc_url = info.get("descriptionurl") or f"https://commons.wikimedia.org/wiki/{urllib.parse.quote(title)}"
        credits_rows.append(
            f"| `{slug}` | [{title}]({desc_url}) | {artist} | {license_name} |"
        )

    # Shaulichy Memorial Complex photograph from @visit_volkovysk Instagram carousel
    shaulichy_src = IG_CACHE_DIR / "shaulichy_5.jpg"
    if not shaulichy_src.exists():
        raise RuntimeError("Missing cached @visit_volkovysk Shaulichy image at .cache/ig/shaulichy_5.jpg")
    print("Cropping shaulichy-memorial <- @visit_volkovysk carousel (DghayRkEeIL)")
    with Image.open(shaulichy_src) as im:
        cropped = im.crop((38, 760, 986, 1224))
        emit_renditions(cropped, "shaulichy-memorial")

    credits_rows.append(
        "| `shaulichy-memorial` | [Visit Volkovysk @visit_volkovysk](https://www.instagram.com/p/DghayRkEeIL/) | Волковысский РТИЦ (`@visit_volkovysk`) | Editorial / Regional TIC archive |"
    )

    CREDITS_PATH.parent.mkdir(parents=True, exist_ok=True)
    CREDITS_PATH.write_text(
        "\n".join(
            [
                "# Image Credits",
                "",
                "All photographs are stored locally under `public/images/places/` in responsive",
                "`1200×800` WebP/JPEG and `640×427` WebP renditions generated by",
                "`scripts/fetch-and-optimize-images.py`.",
                "",
                "| Slug | Source | Author | License |",
                "| --- | --- | --- | --- |",
                *credits_rows,
                "",
            ]
        ),
        encoding="utf-8",
    )
    print(f"Done. Wrote {len(credits_rows)} image sets and {CREDITS_PATH.relative_to(ROOT)}")


if __name__ == "__main__":
    main()
