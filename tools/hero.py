"""Builds aligned hero crops for the profile's split portrait.

Every image is scaled and shifted so the face lands at the same spot and size.
The profile shows hero/<id>-face.webp on the left half and hero/<id>-mask.webp
on the right, so the seam runs down the middle of the face.

Sources: public/characters/<id>.webp (the main portrait) plus extra images in
art-src/ (kept out of public/ so only the finished crops get deployed).

Run from the repo root:  python tools/hero.py
"""
from PIL import Image
import os, re

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.join(HERE, '..')
CHARS = os.path.join(ROOT, 'public', 'characters')
OUT_W, OUT_H = 1100, 756
FACE_W, FACE_X, FACE_Y = 0.36, 0.50, 0.45
BG = (11, 11, 15)

# Main portraits: face boxes derived from the token crops in crop_faces.py
# (centre x, centre y, square side as a fraction of the shorter edge; a face is ~55% of that square).
src = open(os.path.join(HERE, 'crop_faces.py'), encoding='utf-8').read()
CROPS = {k: tuple(map(float, v.split(','))) for k, v in re.findall(r"'(\w+)':\(([^)]*)\)", src)}

# Main portraits whose token crop is clamped or loose: measured face boxes,
# in the same format as EXTRA below.
MAIN = {
    'anakin': (.51, .20, .225),
    'joker':  (.44, .17, .20),
    'matt':   (.37, .21, .30),
}

# Extra images in art-src/: (centre x, centre y, face width as a fraction of image width).
# '<id>-mask' fills the right half. '<id>-face' fills the left half, and then the main
# portrait (already the masked self) moves to the right half.
MASK_SOURCES = {
    'fisk': 'fisk-mask.png',
    'frank': 'frank-mask.jpg',
    'dumbledore': 'dumbledore-mask.jpg',
    'snape': 'moments/snape-4.webp',
}

EXTRA = {
    'fisk-mask': (.502, .331, .227),
    'frank-mask': (.659, .153, .145),
    'dumbledore-mask': (.449, .246, .236),
    'snape-mask': (.561, .222, .12),
    'lelouch-mask':   (.50, .42, .26),   # Zero
    'anakin-mask':    (.54, .47, .25),  # Vader, Battlefront II
    'suzaku-mask':    (.71, .30, .15),   # Knight of Zero
    'iroh-mask':      (.50, .17, .17),   # General Iroh
    'aang-mask':      (.50, .30, .34),   # Avatar State
    'peter-mask':     (.47, .24, .20),   # Spider-Man
    'peter-face':     (.44, .33, .23),   # the bite
    'ayanokoji-mask': (.48, .50, .38),   # the cold stare
    'palpatine-face': (.505, .38, .14),  # Senator Palpatine
    'bruce-face':     (.48, .33, .30),   # Telltale Bruce
    'joker-face':     (.57, .50, .33),   # John Doe
    'harvey-face':    (.52, .38, .38),   # Harvey before the scars
    'matt-face':      (.57, .33, .18),   # Matt Murdock
    'norman-face':    (.36, .37, .16),   # Norman Osborn
    'zuko-face':      (.50, .535, .245), # Zuko (main portrait, border trimmed)
    'zuko-mask':      (.503, .524, .207), # The Blue Spirit
    'azula-face':     (.50, .3411, .2973), # Azula (main portrait, top padded)
    'azula-mask':     (.5267, .393, .3387), # Sozin's Comet, unravelling
    'eddie-face':     (.57, .45, .33),   # Eddie Brock unmasked
    'eddie-mask':     (.559, .2087, .19), # Venom (main portrait, re-measured)
    'kushida-face':   (.55, .269, .385), # Kushida (main portrait, edge glitch cleaned)
    'kushida-mask':   (.553, .4253, .512), # the true Kushida (LN vol. 1)
}

def load(path):
    im = Image.open(path).convert('RGBA')
    base = Image.new('RGB', im.size, BG); base.paste(im, mask=im.split()[3]); return base

def place(im, cx, cy, fw):
    """Scale so a face fw*width wide centred at (cx, cy) lands at the standard spot."""
    w, h = im.size
    s = (FACE_W * OUT_W) / (fw * w)
    c = cx * w - (FACE_X * OUT_W) / s
    f = cy * h - (FACE_Y * OUT_H) / s
    return im.transform((OUT_W, OUT_H), Image.AFFINE, (1 / s, 0, c, 0, 1 / s, f), resample=Image.BICUBIC, fillcolor=BG)

def main_portrait(cid):
    im = load(os.path.join(CHARS, f'{cid}.webp'))
    if cid in MAIN: return place(im, *MAIN[cid])
    cx, cy, side = CROPS[cid]
    return place(im, cx, cy, side * min(im.size) * 0.55 / im.size[0])

out = os.path.join(CHARS, 'hero')
os.makedirs(out, exist_ok=True)
# Only clear crops this script owns; tools/newchars.py writes the new characters' crops here too.
for f in os.listdir(out):
    if f.rsplit('-', 1)[0] in CROPS: os.remove(os.path.join(out, f))
for cid in CROPS:
    face = EXTRA.get(f'{cid}-face'); mask = EXTRA.get(f'{cid}-mask')
    left = place(load(os.path.join(ROOT, 'art-src', f'{cid}-face.webp')), *face) if face else main_portrait(cid)
    left.save(os.path.join(out, f'{cid}-face.webp'), quality=82)
    right = (place(load(os.path.join(ROOT, 'art-src', MASK_SOURCES.get(cid, f'{cid}-mask.webp'))), *mask) if mask
             else main_portrait(cid) if face else None)
    if right: right.save(os.path.join(out, f'{cid}-mask.webp'), quality=82)
print(len(os.listdir(out)), 'hero images')
