"""Brings a new character's art into the site from art-src/portraits/.

For every art-src/portraits/<id>.json ({"token": [cx, cy, side], "face": [cx, cy, fw], "mask": [cx, cy, fw]},
plus an optional "fade": the share of the picture that melts away at its left and right edges):
  public/characters/<id>.webp          main portrait (max 1100px)
  public/characters/face/<id>.webp     320px round-token crop
  public/characters/hero/<id>-face|-mask.webp   aligned split-portrait crops
Run from the repo root:  python tools/newchars.py
"""
from PIL import Image
import json, os, glob

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
SRC = os.path.join(ROOT, 'art-src', 'portraits')
OUT = os.path.join(ROOT, 'public', 'characters')
OUT_W, OUT_H = 1100, 756
FACE_W, FACE_X, FACE_Y = 0.36, 0.50, 0.45
BG = (11, 11, 15)

def load(path):
    im = Image.open(path).convert('RGBA')
    base = Image.new('RGB', im.size, BG); base.paste(im, mask=im.split()[3]); return base

def place(im, cx, cy, fw, fade=0):
    w, h = im.size
    s = (FACE_W * OUT_W) / (fw * w)
    matrix = (1 / s, 0, cx * w - FACE_X * OUT_W / s, 0, 1 / s, cy * h - FACE_Y * OUT_H / s)
    out = im.transform((OUT_W, OUT_H), Image.AFFINE, matrix, resample=Image.BICUBIC, fillcolor=BG)
    if not fade: return out
    # A picture narrower than its half melts into the background instead of ending in a hard edge.
    edge = Image.new('L', (w, 1))
    edge.putdata([min(255, round(255 * min(x, w - 1 - x) / (fade * w))) for x in range(w)])
    alpha = edge.resize((w, h)).transform((OUT_W, OUT_H), Image.AFFINE, matrix, resample=Image.BILINEAR, fillcolor=0)
    return Image.composite(out, Image.new('RGB', out.size, BG), alpha)

for spec in glob.glob(os.path.join(SRC, '*.json')):
    cid = os.path.basename(spec)[:-5]
    main = os.path.join(SRC, f'{cid}.webp')
    if not os.path.exists(main): continue
    j = json.load(open(spec, encoding='utf-8'))
    fade = [j['fade']] if 'fade' in j else []
    im = load(main)
    full = im.copy(); full.thumbnail((1100, 1100), Image.LANCZOS); full.save(os.path.join(OUT, f'{cid}.webp'), quality=84)
    w, h = im.size
    cx, cy, side = j['token']; S = side * min(w, h)
    x0 = max(0, min(w - S, cx * w - S / 2)); y0 = max(0, min(h - S, cy * h - S / 2))
    im.crop((round(x0), round(y0), round(x0 + S), round(y0 + S))).resize((320, 320), Image.LANCZOS).save(os.path.join(OUT, 'face', f'{cid}.webp'), quality=86)
    place(im, *j['face'], *fade).save(os.path.join(OUT, 'hero', f'{cid}-face.webp'), quality=82)
    mask = os.path.join(SRC, f'{cid}-mask.webp')
    if j.get('mask') and os.path.exists(mask):
        place(load(mask), *j['mask'], *fade).save(os.path.join(OUT, 'hero', f'{cid}-mask.webp'), quality=82)
    print('ok', cid)
