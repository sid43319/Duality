import { BY_ID, CHARACTERS, UNIVERSES } from '../characters';
import { profileV3, type XTimeline } from './index';

// Hash links preserve the selected branch, including on reload or a shared URL.
export const xTimeline: XTimeline = typeof location !== 'undefined' &&
  new URLSearchParams(location.search).get('timeline') === 'revised' ? 'revised' : 'original';

/** Every character's v3 profile, computed once and shared by every page. */
export const HISTORIES = Object.fromEntries(CHARACTERS.map(c => {
  const { summary, ...rest } = profileV3(c, xTimeline);
  if (!summary?.identity) throw new Error('Missing v3 result for ' + c.id);
  return [c.id, { ...rest, summary: { ...summary, identity: summary.identity } }];
}));
export type History = (typeof HISTORIES)[string];
export type Step = History['timeline'][number];
export type Summary = NonNullable<History['byContinuity'][string]>;

/** The continuities with at least one decision, in the order the story uses them. */
export const tellings = (id: string) => {
  const { timeline, byContinuity } = HISTORIES[id];
  const seen = [...new Set(timeline.flatMap(t => t.continuities))];
  return Object.keys(byContinuity).length > 1 ? seen : [];
};
export const stepsIn = (id: string, version: string) =>
  HISTORIES[id].timeline.filter(t => !version || t.continuities.includes(version));

/** The telling with the most decisions among those long enough to trace. Empty when there is one story. */
export const mainTelling = (id: string) => tellings(id)
  .filter(v => HISTORIES[id].byContinuity[v]?.journey)
  .sort((a, b) => stepsIn(id, b).length - stepsIn(id, a).length)[0] ?? '';

/** Characters whose conduct and motives are most alike, from other worlds first. */
export function kindred(id: string, count: number) {
  const me = HISTORIES[id].summary;
  const vector = (s: typeof me) => [s.position.x, s.position.y, s.malice, s.selfInterest, s.sacrifice];
  const mine = vector(me);
  return CHARACTERS.filter(c => c.id !== id && c.universe !== BY_ID[id].universe)
    .map(c => {
      const s = HISTORIES[c.id].summary;
      const gap = Math.hypot(...vector(s).map((v, i) => v - mine[i]));
      return { id: c.id, gap: gap - (s.identity.label === me.identity.label ? 12 : 0) };
    })
    .sort((a, b) => a.gap - b.gap).slice(0, count).map(k => k.id);
}
export const worldOf = (id: string) => UNIVERSES[BY_ID[id].universe];
