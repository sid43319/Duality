/**
 * The "what if" layer of a character page. Everything here calls the real model
 * (src/model.ts) on a copy of the character with some moments struck out, so the
 * page can show how the verdict moves as you read the story or rewrite it.
 */
import { useEffect, useRef, useState } from 'react';
import { archetypeOf, profile, type Point, type Profile } from '../model';
import type { Character, Moment } from '../types';

/** Which moments count, given moments switched off one by one and whole versions switched off. */
export function included(c: Character, off: ReadonlySet<number>, offVersions: ReadonlySet<string>): boolean[] {
  return c.moments.map((m, i) => !off.has(i) && !(m.source && offVersions.has(m.source)));
}

/** The model's profile of the character with only the moments that count, or null if none do. */
export function liveProfile(c: Character, on: boolean[]): Profile | null {
  const moments = c.moments.filter((_, i) => on[i]);
  return moments.length ? profile({ ...c, moments }) : null;
}

/** The profile after each step of the story: what the model would say if the story ended there. */
export function prefixProfiles(c: Character, on: boolean[]): (Profile | null)[] {
  const out: (Profile | null)[] = [];
  const so: Moment[] = [];
  c.moments.forEach((m, i) => {
    if (on[i]) so.push(m);
    out.push(so.length ? profile({ ...c, moments: [...so] }) : null);
  });
  return out;
}

/** How light a point is: clean hands and selfless ends. 0 dark .. 100 light. */
export const lightness = (p: Point) => (100 - p.x + p.y) / 2;

export type Tone = 'light' | 'dark' | 'warm' | 'cold' | 'hot' | 'key';
export interface Effect { label: string; tone: Tone; why: string }

/** Plain-word chips that say what a choice did to the character's standing. */
export function effects(c: Character, i: number, on: boolean[], before: Profile | null, after: Profile | null): Effect[] {
  const m = c.moments[i];
  const out: Effect[] = [];
  const earlierSins = c.moments.slice(0, i).some((q, j) => on[j] && q.means >= 50);
  if (m.means >= 50 && !earlierSins) out.push({ label: 'Crosses the line', tone: 'dark', why: 'The first time their methods turn harmful.' });
  if (before && after) {
    const d = lightness(after.pos) - lightness(before.pos);
    if (d <= -2.5) out.push({ label: d <= -8 ? 'Pulls far darker' : 'Pulls darker', tone: 'dark', why: 'Their overall standing moves toward the dark.' });
    else if (d >= 2.5) out.push({ label: d >= 8 ? 'Pulls far lighter' : 'Pulls lighter', tone: 'light', why: 'Their overall standing moves toward the light.' });
    else out.push({ label: 'Holds steady', tone: 'cold', why: 'Their overall standing barely moves.' });
  } else {
    out.push(m.means >= 50
      ? { label: 'Starts in the dark', tone: 'dark', why: 'Their story opens with harmful methods.' }
      : { label: 'Starts in the light', tone: 'light', why: 'Their story opens with clean hands.' });
  }
  if (m.ends >= 70) out.push({ label: 'For others', tone: 'warm', why: 'Done mostly for other people.' });
  else if (m.ends <= 30) out.push({ label: 'For their own sake', tone: 'cold', why: 'Done mostly for themselves.' });
  if (m.pressure >= 80) out.push({ label: 'No real choice', tone: 'hot', why: 'They were cornered.' });
  else if (m.pressure >= 60) out.push({ label: 'Under pressure', tone: 'hot', why: 'They were pushed hard.' });
  else if (m.pressure <= 20) out.push({ label: 'Free choice', tone: 'cold', why: 'Nothing forced their hand.' });
  if (m.cost >= 90) out.push({ label: 'Costs everything', tone: 'hot', why: 'It takes almost everything they had.' });
  else if (m.cost >= 70) out.push({ label: 'Costs dearly', tone: 'hot', why: 'It costs them a great deal.' });
  if (before && after && before.archetype.name !== after.archetype.name)
    out.push({ label: `Now: ${after.archetype.name}`, tone: 'key', why: after.archetype.line });
  return out;
}

/** The archetype the raw position alone would give, ignoring drift: used for map hints. */
export const zoneOf = (p: Point) => archetypeOf(p, 0).name;

/** The three schools of philosophy, each said in one plain line. */
export function lensLine(key: 'util' | 'duty' | 'virtue', v: number): string {
  const s = v >= 0.35 ? 0 : v > -0.35 ? 1 : 2;
  const lines = {
    util: ['Their choices mostly left the world better off.', 'Their choices did about as much good as harm.', 'Their choices mostly left the world worse off.'],
    duty: ['They mostly kept the rules and respected people\'s rights.', 'They kept some rules and broke others.', 'They trampled rules and people\'s rights.'],
    virtue: ['Their choices show the virtues of a good person.', 'Their choices show virtues and vices in equal measure.', 'Their choices mostly reveal vices.'],
  } as const;
  return lines[key][s];
}

const reduced = () => typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;
const ease = (t: number) => 1 - (1 - t) ** 3;

/** Animates a list of numbers toward new targets, so scores glide instead of jumping. */
export function useTween(target: number[], ms = 650): number[] {
  const [shown, setShown] = useState(target);
  const from = useRef(target);
  const cur = useRef(target);
  const key = target.map((v) => v.toFixed(2)).join(',');
  useEffect(() => {
    if (reduced() || cur.current.length !== target.length) { cur.current = target; setShown(target); return; }
    from.current = cur.current;
    const start = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / ms);
      const next = target.map((v, i) => from.current[i] + (v - from.current[i]) * ease(t));
      cur.current = next;
      setShown(next);
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [key]); // eslint-disable-line react-hooks/exhaustive-deps
  return shown;
}
