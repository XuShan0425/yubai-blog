#!/usr/bin/env python3
"""Build the small local Noto Serif SC variable subset used by 余白.

Requires:  pip install fonttools brotli
Run from anywhere:  python tools/build_font_subset.py

It scans every page/style/script in the site, collects the characters that are
actually used, downloads the full OFL-licensed Noto Serif SC variable font from
google/fonts, and subsets it locally to one small WOFF2 file. Re-run it after
adding new pages with new characters. You can raise or lower the weight range
below; the site currently uses 400–900.
"""
from __future__ import annotations

import sys
import urllib.request
from pathlib import Path

from fontTools import subset

ROOT = Path(__file__).resolve().parent.parent
FONT_DIR = ROOT / "assets" / "fonts"
OUT = FONT_DIR / "noto-serif-sc-subset.woff2"
CACHE_DIR = ROOT / "tools" / ".cache"
FULL_URL = "https://raw.githubusercontent.com/google/fonts/main/ofl/notoserifsc/NotoSerifSC%5Bwght%5D.ttf"
LICENSE_URL = "https://raw.githubusercontent.com/google/fonts/main/ofl/notoserifsc/OFL.txt"
UA = {"User-Agent": "yubai-blog-font-builder/1.0"}

# Characters that only appear at runtime (JS strings, CSS generated content).
EXTRA = "已复制请手动复制地址夜间日间切换到深浅色模式复制文章链接成功失败年月日周一二三四五六七八九十百千万零两分钟阅读字回到顶部文章列表§↗↘↓↑←→©·—…“”‘’《》「」『』（）【】、。，；：？！～×"


def collect_characters() -> str:
    chars: set[str] = set(EXTRA)
    patterns = ("*.html", "posts/*.html", "assets/js/*.js", "assets/css/*.css")
    for pattern in patterns:
        for path in sorted(ROOT.glob(pattern)):
            text = path.read_text(encoding="utf-8")
            chars.update(ch for ch in text if ord(ch) >= 32 and ch not in "\r\n\t")
    return "".join(sorted(chars, key=lambda ch: (ord(ch), ch)))


def download(url: str, target: Path) -> None:
    req = urllib.request.Request(url, headers=UA)
    with urllib.request.urlopen(req, timeout=180) as res, target.open("wb") as out:
        while True:
            chunk = res.read(1024 * 256)
            if not chunk:
                break
            out.write(chunk)


def main() -> int:
    characters = collect_characters()
    FONT_DIR.mkdir(parents=True, exist_ok=True)
    CACHE_DIR.mkdir(parents=True, exist_ok=True)
    full_font = CACHE_DIR / "NotoSerifSC-VF.ttf"
    if not full_font.exists() or full_font.stat().st_size < 10_000_000:
        print("Downloading the full Noto Serif SC variable font (~25 MB)...")
        download(FULL_URL, full_font)
    print(f"Subsetting to {len(characters)} characters...")
    args = [
        str(full_font),
        f"--text={characters}",
        f"--output-file={OUT}",
        "--flavor=woff2",
        "--layout-features=*",
        "--name-IDs=*",
        "--no-hinting",
    ]
    subset.main(args)
    license_path = FONT_DIR / "NotoSerifSC-OFL.txt"
    if not license_path.exists():
        download(LICENSE_URL, license_path)
    print(f"wrote {OUT} ({OUT.stat().st_size:,} bytes)")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
