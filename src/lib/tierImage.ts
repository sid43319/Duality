import { BY_ID } from '../data/characters';
import { ROLES, shortName } from '../data/roles';
import { faceUrl } from './art';
import { ORDER, ROWS, type TierList } from './tierlist';

const load = (src: string) => new Promise<HTMLImageElement | null>(done => {
  const img = new Image();
  img.onload = () => done(img);
  img.onerror = () => done(null);
  img.src = src;
});

/** Draws a tier list as a picture people can post. */
export async function tierImage(list: TierList): Promise<Blob> {
  const W = 1200, PAD = 24, LABEL = 200, SIZE = 86, GAP = 3, HEAD = 104, FOOT = 50;
  const perRow = Math.floor((W - PAD * 2 - LABEL) / (SIZE + GAP));
  const rows = ROWS.map(role => ({ role, ids: ORDER.filter(id => list[id] === role) }));
  const tall = (n: number) => Math.max(1, Math.ceil(n / perRow)) * (SIZE + GAP) - GAP;
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = HEAD + rows.reduce((h, r) => h + tall(r.ids.length) + 4, 0) + FOOT;
  const g = canvas.getContext('2d')!;
  await Promise.all([document.fonts.load('60px Anton'), document.fonts.load('600 14px Inter')]);
  const faces = Object.fromEntries(await Promise.all(rows.flatMap(r => r.ids).map(async id => [id, await load(faceUrl(id))] as const)));

  g.fillStyle = '#08080b';
  g.fillRect(0, 0, W, canvas.height);
  g.fillStyle = '#ece6dc';
  g.font = '60px Anton';
  g.textBaseline = 'middle';
  g.fillText('MY TIER LIST', PAD, HEAD / 2 + 4);
  g.textAlign = 'right';
  g.font = '30px Anton';
  g.fillStyle = '#ff4a58';
  g.fillText('ITY', W - PAD, HEAD / 2 + 4);
  g.fillStyle = '#ece6dc';
  g.fillText('DUAL', W - PAD - g.measureText('ITY').width - 2, HEAD / 2 + 4);

  let y = HEAD;
  for (const { role, ids } of rows) {
    const h = tall(ids.length);
    // The row colours live in the stylesheet, so read them from there.
    const probe = Object.assign(document.createElement('i'), { hidden: true });
    probe.dataset.role = role;
    document.body.append(probe);
    const style = getComputedStyle(probe), [back, ink] = [style.getPropertyValue('--r').trim(), style.getPropertyValue('--on').trim()];
    probe.remove();
    g.fillStyle = '#16161b';
    g.fillRect(PAD, y, W - PAD * 2, h);
    g.fillStyle = back;
    g.fillRect(PAD, y, LABEL, h);
    g.fillStyle = ink;
    g.textAlign = 'left';
    g.font = '27px Anton';
    g.fillText(ROLES[role].name.toUpperCase(), PAD + 14, y + h / 2 + 2);
    ids.forEach((id, i) => {
      const x = PAD + LABEL + GAP + (i % perRow) * (SIZE + GAP), top = y + Math.floor(i / perRow) * (SIZE + GAP);
      const img = faces[id];
      if (img) {
        const side = Math.min(img.naturalWidth, img.naturalHeight);
        g.drawImage(img, (img.naturalWidth - side) / 2, 0, side, side, x, top, SIZE, SIZE);
      }
      const shade = g.createLinearGradient(0, top + SIZE * .5, 0, top + SIZE);
      shade.addColorStop(0, '#08080b00');
      shade.addColorStop(1, '#08080be6');
      g.fillStyle = shade;
      g.fillRect(x, top + SIZE * .5, SIZE, SIZE * .5);
      g.fillStyle = '#fff';
      g.textAlign = 'center';
      g.font = '600 13px Inter';
      g.fillText(shortName(id, BY_ID[id].face), x + SIZE / 2, top + SIZE - 10, SIZE - 4);
    });
    y += h + 4;
  }
  g.fillStyle = '#bdb8b0';
  g.textAlign = 'left';
  g.font = '600 16px Inter';
  g.fillText(`Make yours at ${location.host}`, PAD, y + FOOT / 2 - 2);
  return new Promise((done, fail) => canvas.toBlob(b => b ? done(b) : fail(new Error('No picture')), 'image/png'));
}
