/**
 * The Duality model. Everything a character "is" on the site comes out of here,
 * computed from their scored moments. Nothing about their overall morality is hand-set.
 */
import type { Character, Moment } from './types';
import { firstName } from './data/characters';

export interface Point { x: number; y: number }

export interface Profile {
  id: string;
  /** Impact-weighted centre of all their moments: x = means (dirtiness), y = ends (selflessness). */
  pos: Point;
  /** Where each moment sits, in story order. */
  arc: Point[];
  /** Centroids of the public self and the hidden self. */
  facePos: Point | null;
  maskPos: Point | null;
  /** Distance between their two selves, 0..100. */
  duality: number;
  /** For their dark acts only: how much was for others, or forced on them. null if they never did one. */
  justification: number | null;
  /** The headline index: geometric mean of how dark they are overall and how justified their dark acts were. */
  sinner: number;
  /** How much their choices were forced, and what they cost. */
  tragedy: number;
  /** Philosophy: consequences, duty, virtue, each -2..+2. */
  lenses: { util: number; duty: number; virtue: number };
  /** Moral tension across the editorial readings, 0..100. */
  controversy: number;
  within: number;
  between: number;
  /** Change from the start of their story to the end: + toward light, - toward dark. */
  drift: number;
  archetype: Archetype;
}

export interface Archetype { name: string; line: string }

const avg = (ms: Moment[], f: (m: Moment) => number) => {
  const w = ms.reduce((a, m) => a + m.impact, 0);
  return w ? ms.reduce((a, m) => a + f(m) * m.impact, 0) / w : 0;
};
const centroid = (ms: Moment[]): Point | null =>
  ms.length ? { x: avg(ms, (m) => m.means), y: avg(ms, (m) => m.ends) } : null;
const dist = (a: Point, b: Point) => Math.hypot(a.x - b.x, a.y - b.y);
const clamp = (v: number) => Math.max(0, Math.min(100, v));

/** "Light" score of a point: clean hands and selfless ends. */
const light = (p: Point) => (100 - p.x + p.y) / 2;

export function archetypeOf(pos: Point, drift: number): Archetype {
  if (pos.x >= 70 && pos.y <= 25) return { name: 'Predator', line: 'Ruthless, and mostly for themselves.' };
  if (drift >= 25) return { name: 'Redeemed', line: 'Ends their story far lighter than they began it.' };
  if (drift <= -25) return { name: 'Fallen', line: 'Began in the light and walked out of it.' };
  if (pos.x >= 50 && pos.y >= 50) return { name: 'Dirty hands', line: 'Uses harmful methods for other people.' };
  if (pos.x < 50 && pos.y >= 50) return { name: 'Guardian', line: 'Holds the line, mostly clean.' };
  if (pos.x >= 50) return { name: 'Tragic villain', line: 'Does harm, and is harmed by it.' };
  return { name: 'Drifter', line: 'Looks after themselves with relatively little harm to others.' };
}

export function profile(c: Character): Profile {
  const ms = c.moments;
  const pos = centroid(ms)!;
  const face = ms.filter((m) => m.side === 'face');
  const mask = ms.filter((m) => m.side === 'mask');
  const facePos = centroid(face);
  const maskPos = centroid(mask);

  // Duality: gap between the two selves. With only one self, use how far their moments spread.
  const spread = Math.sqrt(avg(ms, (m) => (m.means - pos.x) ** 2 + (m.ends - pos.y) ** 2));
  const duality = clamp(facePos && maskPos ? dist(facePos, maskPos) * 1.15 : spread);

  const sins = ms.filter((m) => m.means >= 50);
  const justification = sins.length ? clamp(avg(sins, (m) => 0.65 * m.ends + 0.35 * m.pressure)) : null;
  const sinner = justification === null ? 0 : Math.sqrt(pos.x * justification);
  const tragedy = clamp(avg(ms, (m) => 0.55 * m.cost + 0.45 * m.pressure));

  const lenses = { util: avg(ms, (m) => m.util), duty: avg(ms, (m) => m.duty), virtue: avg(ms, (m) => m.virtue) };
  // Total variance = mean disagreement within each choice + variation between choices.
  // Scores range from -2 to 2, so the largest possible standard deviation is 2.
  const reading = (m: Moment) => (m.util + m.duty + m.virtue) / 3;
  const centre = avg(ms, reading);
  const within = 50 * Math.sqrt(avg(ms, (m) =>
    ((m.util - reading(m)) ** 2 + (m.duty - reading(m)) ** 2 + (m.virtue - reading(m)) ** 2) / 3));
  const between = 50 * Math.sqrt(avg(ms, (m) => (reading(m) - centre) ** 2));
  const controversy = clamp(Math.hypot(within, between));

  const n = Math.max(1, Math.min(2, Math.floor(ms.length / 2)));
  const drift = light(centroid(ms.slice(-n))!) - light(centroid(ms.slice(0, n))!);

  return {
    id: c.id, pos, arc: ms.map((m) => ({ x: m.means, y: m.ends })), facePos, maskPos,
    duality, justification, sinner, tragedy, lenses, controversy, within, between, drift, archetype: archetypeOf(pos, drift),
  };
}

export function lensVerdict(v: number): string {
  if (v >= 1) return 'Vindicated';
  if (v >= 0.35) return 'Leans justified';
  if (v > -0.35) return 'Torn';
  if (v > -1) return 'Leans condemned';
  return 'Condemned';
}

export const LENS_INFO = {
  util: { name: 'Outcomes', school: 'Consequences', ask: 'Did it leave the world better off?' },
  duty: { name: 'Rights', school: 'Duty', ask: 'Did it respect the rules and people\'s rights, whatever the outcome?' },
  virtue: { name: 'Character', school: 'Virtue', ask: 'What virtues or vices did the choice reveal?' },
} as const;

export type RankKey = 'sinner' | 'duality' | 'controversy' | 'tragedy';

export const RANKS: { key: RankKey; name: string; line: string }[] = [
  { key: 'sinner', name: 'Most justified sinner', line: 'How dark they go, times how much their dark acts can be defended.' },
  { key: 'duality', name: 'Deepest split', line: 'Distance between the face they show and the self they hide.' },
  { key: 'controversy', name: 'Most moral tension', line: 'How widely judgments vary across lenses and moments.' },
  { key: 'tragedy', name: 'Most tragic', line: 'How forced their choices were, and what those choices cost.' },
];

/** Weighted moral position of a single moment as text, for screen readers and tooltips. */
export const describe = (p: Point) =>
  `${p.x < 50 ? 'clean' : 'dirty'} hands (${Math.round(p.x)}), ${p.y >= 50 ? 'for others' : 'for themselves'} (${Math.round(p.y)})`;

/* ───────── The moral fingerprint: six plain-English axes, all 0..100 ───────── */

export type AxisKey = 'ruthless' | 'selfless' | 'defensible' | 'split' | 'tragedy' | 'contested';

export const AXES: { key: AxisKey; name: string; ask: string; lo: string; hi: string }[] = [
  { key: 'ruthless', name: 'Ruthlessness', ask: 'How far will they go to get what they want?', lo: 'Clean hands', hi: 'Anything goes' },
  { key: 'selfless', name: 'Selflessness', ask: 'Who are they really doing it for?', lo: 'Only themselves', hi: 'Everyone else' },
  { key: 'defensible', name: 'Defensibility', ask: 'When they do wrong, can it be defended?', lo: 'Indefensible', hi: 'Fully justified' },
  { key: 'split', name: 'Split self', ask: 'How different is the face they show from the self they hide?', lo: 'One self', hi: 'Two people' },
  { key: 'tragedy', name: 'Tragedy', ask: 'How trapped were they, and what did it cost them?', lo: 'Free, unscathed', hi: 'Trapped, ruined' },
  { key: 'contested', name: 'Moral tension', ask: 'How far apart are the readings of their choices?', lo: 'Consistent', hi: 'Polar opposites' },
];

export function fingerprint(p: Profile): Record<AxisKey, number> {
  return {
    ruthless: p.pos.x,
    selfless: p.pos.y,
    // A character who never crosses the line has nothing to defend: score them as fully defensible.
    defensible: p.justification ?? 100,
    split: p.duality,
    tragedy: p.tragedy,
    contested: p.controversy,
  };
}

/** How light a single moment is, 0 (dark) .. 100 (light). */
export const lightOf = (m: Moment) => (100 - m.means + m.ends) / 2;

/** One sentence that reads the numbers back in plain English. */
export function verdict(c: Character, p: Profile): string {
  const who = firstName(c);
  const x = p.pos.x, y = p.pos.y;
  const hands = x < 30 ? 'keeps clean hands' : x < 40 ? 'mostly keeps clean hands' : x < 50 ? 'bends the rules' : x < 70 ? 'gets their hands dirty' : 'will do almost anything';
  const motive = y >= 70 ? 'for other people' : y >= 50 ? 'mostly for others' : y >= 30 ? 'mostly for themselves' : 'for themselves alone';
  const arc = p.drift >= 30 ? ', and ends far lighter than they began' : p.drift >= 18 ? ', and ends lighter than they began' : p.drift <= -30 ? ', and ends far darker than they began' : p.drift <= -18 ? ', and ends darker than they began' : '';
  const j = p.justification;
  const defend = j === null ? `${who} never truly crosses the line.`
    : j >= 60 ? `Most of what ${who} did wrong can be defended.`
    : j >= 40 ? `${who}'s worst acts split the room.`
    : `${who}'s worst acts are hard to defend.`;
  return `${who} ${hands}, ${motive}${arc}. ${defend}`;
}

/** The characters whose fingerprints sit closest to this one. */
export function nearest(id: string, all: Record<string, Profile>, n = 3): { id: string; match: number }[] {
  const f = fingerprint(all[id]);
  return Object.values(all)
    .filter((q) => q.id !== id)
    .map((q) => {
      const g = fingerprint(q);
      const d = Math.sqrt(AXES.reduce((a, { key }) => a + (f[key] - g[key]) ** 2, 0) / AXES.length);
      return { id: q.id, match: Math.round(Math.max(0, 100 - d * 1.6)) };
    })
    .sort((a, b) => b.match - a.match)
    .slice(0, n);
}

/* ── Plain-language levels: one shared vocabulary for every trait on the site ── */

/** Five words per trait, one per tier (D, C, B, A, S), so a score reads as a description, not a number. */
export const LEVELS: Record<AxisKey, [string, string, string, string, string]> = {
  ruthless: ['Pure', 'Restrained', 'Pragmatic', 'Ruthless', 'Merciless'],
  selfless: ['Selfish', 'Self-serving', 'Torn', 'Devoted', 'Self-sacrificing'],
  defensible: ['Indefensible', 'Hard to defend', 'Debatable', 'Defensible', 'Justified'],
  split: ['Whole', 'Guarded', 'Two-sided', 'Divided', 'Two people'],
  tragedy: ['Untouched', 'Scarred', 'Burdened', 'Tragic', 'Doomed'],
  contested: ['Consistent', 'Slight tension', 'Mixed', 'High tension', 'Extreme tension'],
};

export type Tier = 'S' | 'A' | 'B' | 'C' | 'D';
/** Letter tier for a 0..100 score: S 85+, A 70+, B 50+, C 30+, D below. */
export const tierOf = (score: number): Tier => {
  const v = Math.round(score);
  return (v >= 85 ? 'S' : v >= 70 ? 'A' : v >= 50 ? 'B' : v >= 30 ? 'C' : 'D');
}

/** The word for a trait score, e.g. level('ruthless', 72) -> 'Ruthless'. */
export const level = (key: AxisKey, v: number) => LEVELS[key]['DCBAS'.indexOf(tierOf(v))];
