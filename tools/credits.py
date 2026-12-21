#!/usr/bin/env python3
"""Regenerate the moments/backdrops/portraits sections of public/characters/CREDITS.md (idempotent)."""
import glob, json, os, re, sys
from urllib.parse import unquote, urlparse

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CREDITS = os.path.join(ROOT, "public", "characters", "CREDITS.md")
MARK = "## Moment stills and backdrops"
DIRS = {
    "moment": os.path.join(ROOT, "public", "moments"),
    "backdrop": os.path.join(ROOT, "public", "backdrops"),
    "portrait": os.path.join(ROOT, "art-src", "portraits"),
}

def warn(m): print("warning: " + m, file=sys.stderr)

def original(url):
    p = unquote(urlparse(url).path)
    p = p.split("/revision/")[0]
    return p.rstrip("/").split("/")[-1]

def cell(s): return str(s).replace("|", "\\|").replace("\n", " ").strip()

def load():
    out = []
    for mf in sorted(glob.glob(os.path.join(ROOT, "art-src", "moments", "*.json"))):
        try:
            data = json.load(open(mf, encoding="utf-8"))
        except Exception as e:
            warn(f"{mf}: {e}"); continue
        if isinstance(data, dict):
            data = data.get("items") or data.get("entries") or list(data.values())
        if not isinstance(data, list):
            warn(f"{mf}: not a list"); continue
        for i, e in enumerate(data):
            if not isinstance(e, dict):
                warn(f"{mf}[{i}]: not an object"); continue
            f = e.get("file") or e.get("filename") or e.get("name")
            url = e.get("source") or e.get("url") or e.get("src") or ""
            if not f or not isinstance(f, str):
                warn(f"{mf}[{i}]: missing file"); continue
            out.append(dict(path=f.replace("\\", "/"), wiki=e.get("wiki", ""), url=url,
                            shows=e.get("shows") or e.get("desc") or "", mf=mf))
    return out

def main():
    backdrops, moments, portraits = [], {}, []
    seen = set()
    for e in load():
        path, base = e["path"], os.path.basename(e["path"])
        low = path.lower()
        if low.startswith("backdrops/") or "backdrop" in str(e["shows"]).lower():
            kind = "backdrop"
        elif low.startswith("portraits/") or not re.search(r"-\d+\.\w+$", base):
            kind = "portrait"
            if os.path.exists(os.path.join(DIRS["backdrop"], base)) and not os.path.exists(os.path.join(DIRS["portrait"], base)):
                kind = "backdrop"
        else:
            kind = "moment"
        if not os.path.exists(os.path.join(DIRS[kind], base)):
            if kind == "portrait" and os.path.exists(os.path.join(ROOT, "public", "characters", base)):
                pass
            else:
                warn(f"{path}: not found in {DIRS[kind]}, skipped"); continue
        if (kind, base) in seen: continue
        seen.add((kind, base))
        row = (base, cell(e["shows"]), cell(e["wiki"]), cell(original(e["url"])) if e["url"] else "")
        if kind == "backdrop": backdrops.append(row)
        elif kind == "portrait": portraits.append(row)
        else:
            m = re.match(r"(.+)-(\d+)\.", base)
            moments.setdefault(m.group(1), []).append((int(m.group(2)),) + row)

    def table(rows, first="File"):
        return [f"| {first} | What it shows | Source wiki | Original |", "|---|---|---|---|"] + \
               ["| " + " | ".join(r) + " |" for r in rows]

    L = [MARK, "",
         "These images are screenshots and stills from the community wikis named below (image host: static.wikia.nocookie.net), "
         "used for non-commercial commentary in an unofficial fan project; all rights belong to their respective owners.", ""]
    L += ["### Backdrops", ""] + table(sorted(backdrops)) + [""]
    L += ["### Moment stills", ""]
    for cid in sorted(moments):
        L += [f"#### {cid}", ""] + table([r[1:] for r in sorted(moments[cid])]) + [""]
    if portraits:
        L += ["## New character portraits", ""] + table(sorted(portraits)) + [""]

    versions = json.load(open(os.path.join(ROOT, "art-src", "versions", "sources.json"), encoding="utf-8"))
    L += ["## Adaptation portraits", ""] + table([
        (v["file"], cell(v["shows"]), cell(v["wiki"]), cell(original(v["source"]))) for v in versions
    ]) + [""]

    text = open(CREDITS, encoding="utf-8").read()
    idx = text.find("\n" + MARK)
    head = text[:idx + 1] if idx >= 0 else text
    head = head.rstrip("\n") + "\n\n"
    open(CREDITS, "w", encoding="utf-8", newline="\n").write(head + "\n".join(L).rstrip("\n") + "\n")
    print(f"backdrops={len(backdrops)} moments={sum(len(v) for v in moments.values())} "
          f"characters={len(moments)} portraits={len(portraits)}")

main()
