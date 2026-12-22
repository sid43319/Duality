import signature from '../data/signature.json';
import sizes from '../data/sceneSizes.json';

type Scene = number[];
/** An opening half is a numbered scene or a portrait path, with the horizontal point to keep in view. */
type Half = (number | string)[];
const SIGNATURE = signature as Record<string, { open?: Half[]; scenes: Scene[]; pending?: string }>;
const SIZES = sizes as Record<string, number[]>;

const url = (path: string) => `${import.meta.env.BASE_URL}${path}.webp`;
export const artPending = (id: string) => !!SIGNATURE[id]?.pending;
// Editorial previews never substitute a different character or incident.
function initials(id: string, light = false) {
  const ink = light ? '#151419' : '#ece6dc', paper = light ? '#ece6dc' : '#151419';
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="400" height="400"><rect width="100" height="100" fill="${paper}"/><text x="50" y="65" text-anchor="middle" font-family="Georgia,serif" font-weight="bold" font-size="42" fill="${ink}">${SIGNATURE[id].pending}</text></svg>`;
  return 'data:image/svg+xml,' + encodeURIComponent(svg);
}
export const stillUrl = (id: string, still?: number) => still && !artPending(id) ? url(`moments/${id}-${still}`) : null;
export const sceneUrl = (name: string) => url('scenes/' + name);
export const backdropUrl = (universe: string) => url('backdrops/' + universe);
export const faceUrl = (id: string) => artPending(id) ? initials(id) : url(`characters/face/${id}`);

/** The large picture for a signature scene, or null when the scene is told small. */
export function signatureScene(id: string, still?: number) {
  if (artPending(id)) return null;
  const scene = SIGNATURE[id].scenes.find(([n]) => n === still);
  if (!scene) return null;
  const [w, h] = SIZES[`${id}-${still}`];
  return { src: sceneUrl(`${id}-${still}`), focus: `${scene[1]}% ${scene[2]}%`, w, h };
}

/** The two halves that meet at the seam: an aligned face and mask, or two real scenes. */
export function opening(id: string): { src: string; focus?: string }[] {
  if (artPending(id)) return [{ src: initials(id, true) }, { src: initials(id) }];
  const { open } = SIGNATURE[id];
  if (!open) return ['face', 'mask'].map(side => ({ src: url(`characters/hero/${id}-${side}`) }));
  return open.map(([source, x]) => ({
    src: url(typeof source === 'number' ? `scenes/${id}-${source}` : source as string), focus: `${x}% 35%`,
  }));
}
