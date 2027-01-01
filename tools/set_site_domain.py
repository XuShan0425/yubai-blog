"""Replace the placeholder site URL (and optionally the contact email) across the site.

Usage:
    python tools/set_site_domain.py https://yourname.github.io/yubai-blog
    python tools/set_site_domain.py https://your-domain.com --email you@example.com
    python tools/set_site_domain.py https://new-domain.com --from-url https://old-domain.com
"""

from __future__ import annotations

import argparse
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
PLACEHOLDER_URL = "https://example.com"
PLACEHOLDER_EMAIL = "hello@example.com"


def site_files() -> list[Path]:
    files = [ROOT / "index.html", ROOT / "404.html"]
    files += sorted((ROOT / "posts").glob("*.html"))
    files += [ROOT / "feed.xml", ROOT / "sitemap.xml", ROOT / "robots.txt"]
    return files


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("base_url", help="Public base URL, e.g. https://yourname.github.io/yubai-blog")
    parser.add_argument("--from-url", default=PLACEHOLDER_URL, help="Existing base URL to replace")
    parser.add_argument("--email", help="Contact email (replaces hello@example.com)")
    args = parser.parse_args()

    base = args.base_url.rstrip("/")
    old = args.from_url.rstrip("/")
    if not base.startswith(("https://", "http://")):
        parser.error("base_url must start with https:// or http://")

    changed = []
    remaining_email = 0
    for path in site_files():
        text = path.read_text(encoding="utf-8")
        new = text.replace(old + "/", base + "/").replace(old, base)
        if args.email:
            new = new.replace(PLACEHOLDER_EMAIL, args.email)
        remaining_email += new.count(PLACEHOLDER_EMAIL)
        if new != text:
            path.write_text(new, encoding="utf-8")
            changed.append(path.relative_to(ROOT).as_posix())

    print(f"Site URL: {base}")
    print(f"Updated {len(changed)} files: {', '.join(changed) if changed else '(already up to date)'}")
    if remaining_email:
        print(f"Reminder: {remaining_email} placeholder email(s) still read {PLACEHOLDER_EMAIL}. Run again with --email.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
