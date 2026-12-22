import type { Character, Universe, UniverseId } from '../types';

export const UNIVERSES: Record<UniverseId, Universe> = {
  cg: { name: 'Code Geass', sub: 'Lelouch of the Rebellion', color: '#d0339a', medium: 'Anime series', kind: 'Anime' },
  sw: { name: 'Star Wars', sub: 'Films, The Clone Wars, Rebels & more', color: '#3b8fe8', medium: 'Films & animated series', kind: 'Film' },
  atla: { name: 'Avatar', sub: 'The Last Airbender', color: '#f07f1a', medium: 'Animated series', kind: 'Animated' },
  bat: { name: 'Batman', sub: 'Films, animated series & the Telltale games', color: '#e8b917', medium: 'Films, animated series & games', kind: 'Film' },
  dd: { name: 'Daredevil', sub: 'Netflix series & Born Again', color: '#c0234e', medium: 'Live-action TV series', kind: 'TV' },
  spider: { name: 'Spider-Man', sub: 'Raimi, Amazing, MCU & Spectacular', color: '#e5322d', medium: 'Films & animated series', kind: 'Film' },
  hp: { name: 'Harry Potter', sub: 'Books & films', color: '#1fb3a8', medium: 'Books & films', kind: 'Books' },
  sv: { name: 'Smallville', sub: 'Seasons 1–3 above all', color: '#3fae5a', medium: 'Live-action TV series', kind: 'TV' },
  cote: { name: 'Classroom of the Elite', sub: 'Anime & light novels', color: '#8b6cf0', medium: 'Anime & light novels', kind: 'Anime' },
  xmen: { name: 'X-Men', sub: 'Original and revised timelines', color: '#9fb4c7', medium: 'Films', kind: 'Film' },
};

/** How the site refers to a character in a sentence, without a title: 'Prince Zuko' -> 'Zuko'. */
const SHORT: Record<string, string> = {
  voldemort: 'Voldemort', grievous: 'Grievous',
  palpatine: 'Palpatine', joker: 'The Joker', fisk: 'Fisk', snape: 'Snape', dumbledore: 'Dumbledore',
  ayanokoji: 'Ayanokoji', kushida: 'Kushida', horikita: 'Horikita', frank: 'Frank', maul: 'Maul', dooku: 'Dooku',
};
export const firstName = (c: Character) => SHORT[c.id] ?? c.face.replace(/^(Prince|Princess|Count|Fire Lord)\s+/, '').split(' ')[0];

/** Every character lives in its own file under ./cast/ and joins the roster automatically. */
const CAST = Object.values(import.meta.glob<Record<string, Character>>('./cast/*.ts', { eager: true }))
  .flatMap((mod) => Object.values(mod).filter((v): v is Character => !!v && typeof v === 'object' && 'moments' in v));
const U_ORDER = Object.keys(UNIVERSES);
/** Everyone, grouped by universe in the order above; longer profiles first within a universe, then by name. */
export const CHARACTERS: Character[] = CAST
  .map((c, i) => ({ c, i }))
  .sort((a, b) => U_ORDER.indexOf(a.c.universe) - U_ORDER.indexOf(b.c.universe)
    || Number(!!(b.c.spotlight || b.c.extended)) - Number(!!(a.c.spotlight || a.c.extended)) || a.c.face.localeCompare(b.c.face))
  .map(({ c }) => c);

export const BY_ID: Record<string, Character> = Object.fromEntries(CHARACTERS.map((c) => [c.id, c]));
