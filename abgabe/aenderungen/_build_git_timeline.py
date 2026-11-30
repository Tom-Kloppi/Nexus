# -*- coding: utf-8 -*-
"""Build abgabe/aenderungen/timeline.md from _git_log_raw.txt"""
from __future__ import annotations

import re
from collections import Counter, defaultdict
from pathlib import Path

ROOT = Path(__file__).resolve().parent
raw_path = ROOT / "_git_log_raw.txt"
raw = raw_path.read_text(encoding="utf-8-sig").strip().splitlines()

rows = []
for line in raw:
    if not line.strip():
        continue
    parts = line.split("|", 4)
    if len(parts) < 5:
        continue
    h, ts, an, ae, msg = parts
    rows.append((h, ts, an, ae, msg))
rows.reverse()  # oldest first


def local_day(ts: str) -> str:
    return ts[:10]


def author_label(an: str, ae: str) -> str:
    ae = ae.lower()
    if "tom.kloppenburg" in ae or an in ("Tom-Kloppi", "TomKl"):
        return "Tom"
    if "cursoragent" in ae or an == "Cursor Agent":
        return "Cursor Agent (über Tom)"
    if "agent@nexus.local" in ae or an == "NEXUS Agent":
        return "NEXUS Agent (lokal)"
    return an


by_day: dict[str, list] = defaultdict(list)
for h, ts, an, ae, msg in rows:
    by_day[local_day(ts)].append((h, ts, author_label(an, ae), msg))

prs = []
for h, ts, an, ae, msg in rows:
    if "(#" in msg or "Merge pull request" in msg or msg.startswith("Merge origin/"):
        prs.append((h, ts, author_label(an, ae), msg))

out: list[str] = []
out.append("# Timeline nur aus GitHub / Git")
out.append("")
out.append(
    "Nur Commits aus der Repository-Historie (alle Branches via `git log --all`). "
    "Edumaps, Playtest und inhaltliche Element-Erklärungen stehen woanders "
    "(`projektdokumentation/`, `aenderungen/element_*.md`)."
)
out.append("")
out.append(
    f"Erzeugt aus {len(rows)} Commits. Autor-Zuordnung: Tom = Commits mit TomKl / Tom-Kloppi; "
    "Cursor Agent = Cloud-/Cursor-Agent-Commits unter Toms Repo; NEXUS Agent = lokaler Agent."
)
out.append("")
out.append(
    "Hinweis: Ein Push ist in Git kein eigener Eintrag. Jeder Commit unten gehörte zu einem "
    "Push auf GitHub (oder wurde lokal committed und später gepusht). "
    "Merge-Commits mit `(#Nummer)` sind gemergte Pull Requests."
)
out.append("")
out.append("## Pull-Request-Merges und Merge-Commits")
out.append("")
out.append("| Wann (ISO) | Hash | Wer | Nachricht |")
out.append("| --- | --- | --- | --- |")
for h, ts, who, msg in prs:
    safe = msg.replace("|", "\\|")
    out.append(f"| {ts} | `{h}` | {who} | {safe} |")
out.append("")
out.append("## Alle Commits nach Tag")
out.append("")

for day in sorted(by_day.keys()):
    items = by_day[day]
    n = len(items)
    label = "Commit" if n == 1 else "Commits"
    out.append(f"### {day} ({n} {label})")
    out.append("")
    out.append("| Uhrzeit | Hash | Wer | Commit-Nachricht |")
    out.append("| --- | --- | --- | --- |")
    for h, ts, who, msg in items:
        t = ts[11:19] if len(ts) > 19 else ts
        safe = msg.replace("|", "\\|")
        out.append(f"| {t} | `{h}` | {who} | {safe} |")
    out.append("")

c_month = Counter()
c_author = Counter()
for day, items in by_day.items():
    c_month[day[:7]] += len(items)
    for _h, _ts, who, _msg in items:
        c_author[who] += 1

out.append("## Kurzstatistik")
out.append("")
out.append("| Monat | Anzahl Commits |")
out.append("| --- | --- |")
for m in sorted(c_month):
    out.append(f"| {m} | {c_month[m]} |")
out.append("")
out.append("| Autor (zugeordnet) | Anzahl Commits |")
out.append("| --- | --- |")
for a, n in c_author.most_common():
    out.append(f"| {a} | {n} |")
out.append("")
out.append("Rohdaten: `_git_log_raw.txt` (gleiche Commits, maschinenlesbar).")
out.append("")

(ROOT / "timeline.md").write_text("\n".join(out), encoding="utf-8")
print(f"wrote timeline.md days={len(by_day)} commits={len(rows)} merges={len(prs)}")
print("authors", dict(c_author))
