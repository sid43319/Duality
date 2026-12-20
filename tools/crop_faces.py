"""Square, face-centred token crops: python tools/crop_faces.py"""
from PIL import Image
import os
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'public', 'characters'))
# id: (center x, center y, side) as fractions; side is of the image's shorter edge
F = {
 'lelouch':(.50,.36,.62),'suzaku':(.50,.35,.62),'anakin':(.50,.16,.42),'palpatine':(.50,.13,.34),
 'zuko':(.50,.30,.70),'azula':(.50,.32,.72),'iroh':(.50,.32,.72),'aang':(.48,.42,.80),
 'bruce':(0.53, 0.19, 0.42),'joker':(0.5, 0.18, 0.42),'harvey':(.50,.36,.75),'matt':(0.47, 0.29, 0.36),'frank':(0.52, 0.23, 0.44),'fisk':(0.45, 0.17, 0.36),
 'peter':(0.45, 0.21, 0.42),'eddie':(.55,.30,.62),'norman':(.50,.40,.80),'snape':(0.55, 0.34, 0.62),
 'dumbledore':(.48,.22,.58),'ayanokoji':(0.48, 0.12, 0.56),'kushida':(0.47, 0.14, 0.58),
}
for cid,(cx,cy,s) in F.items():
    src = Image.open(f'{cid}.webp').convert('RGBA'); im = Image.new('RGB', src.size, (17,17,22)); im.paste(src, mask=src.split()[3]); w,h = im.size
    side = s*min(w,h); x0 = cx*w - side/2; y0 = cy*h - side/2
    x0 = max(0,min(w-side,x0)); y0 = max(0,min(h-side,y0))
    im.crop((round(x0),round(y0),round(x0+side),round(y0+side))).resize((320,320),Image.LANCZOS).save(f'face/{cid}.webp',quality=86)
    # keep full art reasonably light
print('done', len(F))
