"""Turns originals in art-src/moments and art-src/backdrops into web images.

moments/<id>-<n>.webp: 16:9, 960px wide.  backdrops/<u>.webp: 16:9, 1600px wide.
Run from the repo root:  python tools/stills.py
"""
from PIL import Image
import os, glob

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')

def fit(src, dst, w):
    im = Image.open(src).convert('RGB')
    iw, ih = im.size
    tw, th = (iw, round(iw * 9 / 16)) if iw / ih < 16 / 9 else (round(ih * 16 / 9), ih)
    # Keep the upper part of tall frames, where faces usually are.
    x0 = (iw - tw) // 2; y0 = max(0, min(ih - th, round((ih - th) * 0.3)))
    im = im.crop((x0, y0, x0 + tw, y0 + th))
    if im.width > w: im = im.resize((w, round(w * 9 / 16)), Image.LANCZOS)
    im.save(dst, quality=80)

n = 0
for kind, w in (('moments', 960), ('backdrops', 1600)):
    out = os.path.join(ROOT, 'public', kind); os.makedirs(out, exist_ok=True)
    for f in glob.glob(os.path.join(ROOT, 'art-src', kind, '*.webp')):
        fit(f, os.path.join(out, os.path.basename(f)), w); n += 1
print(n, 'images')
