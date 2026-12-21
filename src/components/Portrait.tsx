import { useEffect, useState, type CSSProperties } from 'react';
import { BY_ID, UNIVERSES } from '../data/characters';

/**
 * Images are optional everywhere: each lookup tries a list of paths (relative to public/, no extension)
 * and settles on the first that loads, or null. Missing art falls back to monograms and theme visuals.
 *
 *   characters/<id>        full portrait
 *   characters/face/<id>   square face crop for round tokens
 *   characters/hero/<id>-face|-mask   aligned crops for the split portrait
 *   moments/<id>-<n>       a still for moment n (1-based)
 *   backdrops/<universe>   a wide scene for the universe theme
 */
const EXT = ['webp', 'jpg', 'png'];
const cache = new Map<string, string | null>();
const pending = new Map<string, Promise<string | null>>();

function probe(path: string): Promise<string | null> {
  if (cache.has(path)) return Promise.resolve(cache.get(path)!);
  if (!pending.has(path)) {
    const suffixes = /\.(webp|jpe?g|png)$/i.test(path) ? [''] : EXT.map(ext => '.' + ext);
    const tryExt = (i: number): Promise<string | null> =>
      i >= suffixes.length
        ? Promise.resolve(null)
        : new Promise((res) => {
            const url = `${import.meta.env.BASE_URL}${path}${suffixes[i]}`;
            const img = new Image();
            img.onload = () => res(url);
            img.onerror = () => res(tryExt(i + 1));
            img.src = url;
          });
    // Only hits are remembered, so art added while the page is open still turns up on the next lookup.
    pending.set(path, tryExt(0).then((u) => { if (u) cache.set(path, u); else pending.delete(path); return u; }));
  }
  return pending.get(path)!;
}

const known = (paths: string[]) => paths.map((k) => cache.get(k)).find(Boolean) ?? null;

/** First image in the list that exists. */
export function useImg(...paths: string[]): string | null {
  const key = paths.join('|');
  const [state, setState] = useState<{ key: string; url: string | null }>({ key, url: known(paths) });
  useEffect(() => {
    let live = true;
    const list = key.split('|');
    const next = (i: number): Promise<string | null> =>
      i >= list.length ? Promise.resolve(null) : probe(list[i]).then((u) => u ?? next(i + 1));
    next(0).then((url) => live && setState({ key, url }));
    return () => { live = false; };
  }, [key]);
  return state.key === key ? state.url : known(paths);
}

const CHAIN = {
  full: (id: string) => [`characters/${id}`],
  face: (id: string) => [`characters/face/${id}`, `characters/${id}`],
  heroFace: (id: string) => [`characters/hero/${id}-face`, `characters/${id}`],
  heroMask: (id: string) => [`characters/hero/${id}-mask`, `characters/hero/${id}-face`, `characters/${id}`],
};

// Scene art stays tied to its telling. Main portraits can use distinct face and mask sources.
type PortraitSource = { full: string } & Partial<Record<keyof typeof CHAIN, string>>;
const filmPortraits: Record<string, PortraitSource> = {
  peter: { full: 'characters/versions/peter-1', heroMask: 'characters/hero/peter-raimi.jpg' },
  gwen: { full: 'characters/versions/gwen-3' },
  joker: { full: 'characters/versions/joker-4', heroFace: 'moments/joker-7', heroMask: 'moments/joker-9' },
  norman: { full: 'characters/versions/norman-1', heroMask: 'moments/norman-3' },
  bruce: { full: 'characters/hero/bruce-film.jpg', face: 'characters/versions/bruce-6', heroMask: 'moments/bruce-10' },
  lana: { full: 'characters/hero/lana-season1.jpg' },
};

export function useArt(id: string, kind: keyof typeof CHAIN = 'full') {
  const source = filmPortraits[id];
  const preferred = source?.[kind] ?? source?.full;
  const paths = CHAIN[kind](id);
  return useImg(...(preferred ? [preferred, ...paths] : paths));
}

export const initials = (name: string) =>
  name.replace(/^(Prince|Princess|Count|Darth|Mr\.|Lord|The)\s+/i, '').split(/\s+/).slice(0, 2).map((w) => w[0]).join('');

/** Keep the head and shoulders in view for the full-length season one photo. */
export function faceFrame(id: string, r: number) {
  const scale = id === 'lana' ? 1.65 : 1;
  return {
    x: -r * scale * (id === 'lana' ? 1.18 : 1), y: -r,
    width: 2 * r * scale, height: 2 * r * scale, preserveAspectRatio: id === 'lana' ? 'xMidYMin slice' : 'xMidYMid slice',
  };
}

/** Round face for HTML contexts. */
export function Portrait({ id, className = '', alt = true }: { id: string; className?: string; alt?: boolean }) {
  const c = BY_ID[id];
  const url = useArt(id, 'face');
  const col = UNIVERSES[c.universe].color;
  return (
    <div className={`portrait ${className}`} style={{ '--c': col } as CSSProperties} role="img" aria-label={alt ? c.face : undefined}>
      {url ? <img src={url} alt="" draggable={false} /> : <span className="mono">{initials(c.face)}</span>}
    </div>
  );
}
