#!/usr/bin/env python3
"""scripts/check_brief.py - checks a daily options market brief before it is committed.

    python scripts/check_brief.py _market_analysis/2026-12-14-options-market-brief-2026-12-14.md

Prints every problem and exits 1, or prints "OK" and exits 0. The brief format is in scripts/brief_template.md.
Rules come from the attorney's marketing review (no return claims, no stock picks) and from copyright care
(news in our own words, short quotes only).
"""
from __future__ import annotations

import re
import sys
from datetime import date
from pathlib import Path

import yaml

ROOT = Path(__file__).resolve().parent.parent
NAME = re.compile(r"^(\d{4}-\d{2}-\d{2})-options-market-brief-(\d{4}-\d{2}-\d{2})\.md$")
SECTIONS = [r"top stories", r"the numbers", r"what it means for covered calls and cash-secured puts", r"calendar"]
BANNED = [
    (r"\b\d+(\.\d+)?\s*%\s*(a|per)\s*(year|month|week)\b", "a return-per-period claim"),
    (r"\bguarantee", "'guarantee'"),
    (r"\brisk[- ]free\b", "'risk-free'"),
    (r"\bget rich\b", "'get rich'"),
    (r"\b(we|i) recommend\b", "a recommendation"),
    (r"\byou should (buy|sell|short)\b", "a buy/sell instruction"),
    (r"\b(buy|sell|short) (it|them|the stock|shares) (now|today)\b", "a buy/sell instruction"),
    (r"\bpassive income\b", "'passive income' (sounds like an income promise)"),
]
TRADE_IDEA = re.compile(r"\b(?i:sell|selling|sold|buy|buying|write|writing)\s+(?i:a\s+|the\s+|some\s+)?(?i:covered\s+)?"
                        r"(?i:puts?|calls?|shares|options)\s+(?i:on|of|in)\s+\$?[A-Z]{1,5}\b")
LINK = re.compile(r"\[([^\]]+)\]\(([^)\s]+)\)")
QUOTE = re.compile(r"[“\"]([^”\"\n]{2,})[”\"]")


def internal_target_exists(url: str) -> bool:
    path = re.sub(r"^https://getfortfolio\.com", "", url).split("#")[0]
    m = re.fullmatch(r"/blog/(strategies|education|market-analysis)/([a-z0-9-]+)/", path)
    if m:
        folder = {"strategies": "_strategies", "education": "_education", "market-analysis": "_market_analysis"}[m[1]]
        return any(p.name.endswith(f"-{m[2]}.md") or p.stem == m[2] for p in (ROOT / folder).glob("*.md"))
    m = re.fullmatch(r"/(tools|guide)/([a-z0-9-]+)/", path)
    if m:
        d = ROOT / m[1] / m[2]
        return (d / "index.html").exists() or (d / "index.md").exists() or \
            (m[1] == "guide" and any(p.stem.endswith(m[2]) for p in (ROOT / "_guide").glob("*.md")))
    return path in ("/", "/tools/", "/blog/", "/guide/")


def check(path: Path) -> list:
    errs = []
    m = NAME.match(path.name)
    if not m or m[1] != m[2]:
        errs.append(f"file name must be YYYY-MM-DD-options-market-brief-YYYY-MM-DD.md with the same date twice: {path.name}")
    text = path.read_text(encoding="utf-8")
    parts = text.split("---", 2)
    if not text.startswith("---") or len(parts) < 3:
        return errs + ["front matter missing (--- ... ---)"]
    try:
        fm = yaml.safe_load(parts[1]) or {}
    except yaml.YAMLError as e:
        return errs + [f"front matter isn't valid YAML: {e}"]
    body = parts[2]

    t = str(fm.get("title", ""))
    if not 30 <= len(t) <= 80 or "market brief" not in t.lower():
        errs.append(f"title must be 30-80 characters and contain 'Market Brief' ({len(t)}): {t!r}")
    d = str(fm.get("description", ""))
    if not 110 <= len(d) <= 170:
        errs.append(f"description must be 110-170 characters ({len(d)})")
    if not str(fm.get("subtitle", "")).strip():
        errs.append("subtitle missing")
    if fm.get("brief") is not True:
        errs.append("front matter needs brief: true")
    if m and not str(fm.get("date", "")).startswith(m[1]):
        errs.append(f"date {fm.get('date')!r} doesn't match the file name's {m[1]}")
    tags = fm.get("tags") or []
    if "market-brief" not in tags:
        errs.append("tags must include market-brief")
    src = fm.get("sources") or []
    urls = [s.get("url", "") for s in src if isinstance(s, dict)]
    if len(src) < 3 or len(urls) != len(src) or not all(re.match(r"https?://", u) for u in urls):
        errs.append("sources: at least 3, each with title, publisher and an http(s) url")
    if len(set(urls)) != len(urls):
        errs.append("sources: the same url is listed twice")
    if any("getfortfolio.com" in u for u in urls):
        errs.append("sources are outside sites, not getfortfolio.com")

    words = len(re.findall(r"[A-Za-z0-9$%.,'-]+", re.sub(r"\(https?://[^)]+\)", "", body)))
    if not 450 <= words <= 1200:
        errs.append(f"body must be 450-1200 words ({words})")
    heads = [h.strip().lower() for h in re.findall(r"^##\s+(.+)$", body, re.M)]
    pos = []
    for s in SECTIONS:
        hit = [i for i, h in enumerate(heads) if re.search(s, h)]
        if not hit:
            errs.append(f"missing a '## ...{s}...' section")
        else:
            pos.append(hit[0])
    if pos != sorted(pos):
        errs.append("sections out of order (top stories, the numbers, what it means..., calendar)")

    links = LINK.findall(body)
    internal = [u for _, u in links if u.startswith("/") or "getfortfolio.com" in u]
    external = [u for _, u in links if re.match(r"https?://", u) and "getfortfolio.com" not in u]
    guides = [u for u in internal if re.search(r"/(blog/strategies|blog/education|tools|guide)/[a-z0-9-]+/", u)]
    if len(guides) < 2:
        errs.append("link at least 2 FortFolio guides or tools (/blog/strategies/.../, /tools/.../)")
    for u in sorted(set(internal)):
        if not internal_target_exists(u):
            errs.append(f"internal link to a page that doesn't exist: {u}")
    if len(external) < 3:
        errs.append("link the news sources inline (at least 3 outside links in the text)")

    for q in QUOTE.findall(re.sub(r"\(https?://[^)]+\)", "", body)):
        if len(q.split()) > 15:
            errs.append(f"quote over 15 words; paraphrase it instead: \"{q[:60]}...\"")
    if "{{" in body or "{%" in body:
        errs.append("body contains {{ or {% (breaks the site build)")
    low = (t + " " + d + " " + body).lower()
    for pat, what in BANNED:
        if re.search(pat, low):
            errs.append(f"marketing rules: remove {what}")
    for hit in TRADE_IDEA.finditer(body):
        errs.append(f"marketing rules: reads like a trade idea for a ticker: {hit.group(0)!r}")
    return errs


def main(argv=None) -> int:
    argv = argv if argv is not None else sys.argv[1:]
    if not argv:
        print(__doc__)
        return 2
    bad = 0
    for a in argv:
        p = Path(a)
        errs = check(p)
        if errs:
            bad = 1
            print(f"{p.name}:")
            for e in errs:
                print(f"  - {e}")
        else:
            print(f"{p.name}: OK")
    return bad


if __name__ == "__main__":
    raise SystemExit(main())
