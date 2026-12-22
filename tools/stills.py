"""Turns originals in art-src/moments and art-src/backdrops into web images.

public/moments/<id>-<n>.webp   16:9, up to 960px wide (every scene)
public/scenes/<id>-<n>.webp    whole frame, up to 1600px wide (scenes named in src/data/signature.json)
public/backdrops/<u>.webp      16:9, up to 1600px wide
Very dark film stills are lifted so they read without a glow or an overlay on top.
Run from the repo root:  python tools/stills.py
"""
from PIL import Image, ImageStat
from concurrent.futures import ThreadPoolExecutor
import glob, json, math, os, time

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
SIZES = {}  # '<id>-<n>' -> pixel size of the large still, so pages never stretch one too far
FOCUS = {}  # '<id>-<n>' -> (x, y) as fractions of the original
for cid, entry in json.load(open(os.path.join(ROOT, 'src', 'data', 'signature.json'), encoding='utf-8')).items():
    for scene in entry.get('open', []):
        if isinstance(scene[0], int): FOCUS[f'{cid}-{scene[0]}'] = (scene[1] / 100, 0.4)
    for n, x, y in entry['scenes']: FOCUS[f'{cid}-{n}'] = (x / 100, y / 100)

def save(im, dst, q):
    # Windows can briefly lock a file that a dev server or virus scanner is reading.
    for attempt in range(5):
        try: return im.save(dst, quality=q)
        except OSError:
            if attempt == 4: raise
            time.sleep(0.4)

def lift(im):
    mean = ImageStat.Stat(im.convert('L')).mean[0]
    if mean >= 48: return im
    g = max(0.6, math.log(54 / 255) / math.log(max(mean, 1) / 255))
    return im.point([round(255 * (v / 255) ** g) for v in range(256)] * 3)

def fit(im, dst, w, focus):
    iw, ih = im.size
    tw, th = (iw, round(iw * 9 / 16)) if iw / ih < 16 / 9 else (round(ih * 16 / 9), ih)
    # Without a focal point, keep the upper part of tall frames, where faces usually are.
    fx, fy = focus or (0.5, 0.3)
    x0 = round((iw - tw) * fx); y0 = round((ih - th) * fy)
    im = im.crop((x0, y0, x0 + tw, y0 + th))
    if im.width > w: im = im.resize((w, round(w * 9 / 16)), Image.LANCZOS)
    save(im, dst, 80)

def build(job):
    kind, f = job
    key = os.path.basename(f)[:-5]
    im = Image.open(f).convert('RGB')
    if kind == 'moments': im = lift(im)
    fit(im, os.path.join(ROOT, 'public', kind, key + '.webp'), 1600 if kind == 'backdrops' else 960, FOCUS.get(key))
    if kind == 'moments' and key in FOCUS:
        im.thumbnail((1600, 1600), Image.LANCZOS)
        save(im, os.path.join(ROOT, 'public', 'scenes', key + '.webp'), 82)
        SIZES[key] = im.size

if __name__ == '__main__':
    for d in ('moments', 'scenes', 'backdrops'): os.makedirs(os.path.join(ROOT, 'public', d), exist_ok=True)
    jobs = [(k, f) for k in ('moments', 'backdrops') for f in glob.glob(os.path.join(ROOT, 'art-src', k, '*.webp'))]
    with ThreadPoolExecutor(min(6, os.cpu_count() or 2)) as pool: list(pool.map(build, jobs))
    with open(os.path.join(ROOT, 'src', 'data', 'sceneSizes.json'), 'w', encoding='utf-8', newline='\n') as f:
        f.write('{\n' + ',\n'.join(f'  "{k}": [{w}, {h}]' for k, (w, h) in sorted(SIZES.items())) + '\n}\n')
    print(len(jobs), 'originals')
