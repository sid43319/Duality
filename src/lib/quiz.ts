import { CHARACTERS } from '../data/characters';
import { ACTS, PER_ACT, type QuizOption, type Scenario } from '../data/quiz';
import { CAST, ROLE_OF, type Role } from '../data/roles';
import { HISTORIES } from '../data/v3/histories';
import { decision, summarize } from '../modelV3';

type Random = () => number;
const shuffle = <T,>(items: T[], random: Random) => items.map(item => ({ item, at: random() })).sort((a, b) => a.at - b.at).map(({ item }) => item);
const mean = (values: number[]) => values.length ? values.reduce((a, b) => a + b, 0) / values.length : 0;

/** A scene with its three options in a fresh order. The canon option uses the character's own ratings. */
function open({ id, moment, you, canon, alts, art }: Scenario, act: number, random: Random) {
  const step = HISTORIES[id].timeline.find(t => t.scene.title === moment);
  if (!step) throw new Error(`Quiz scene not found: ${id}, ${moment}`);
  const answers: (QuizOption & { canon?: boolean })[] = [{ ...canon, ratings: step.ratings, canon: true }, ...alts];
  const read = answers.map(o => ({ ...o, reading: decision(o.ratings, step.scene.impact) }));
  const light = read.map(o => o.reading.light);
  const [low, high] = [Math.min(...light), Math.max(...light)];
  const options = read.map(o => ({
    ...o,
    /** 0 is the harshest thing you could do here, 1 the kindest. */
    kind: high > low ? (o.reading.light - low) / (high - low) : 1,
    hurtToHelp: o.reading.x >= 75 && o.reading.benevolence >= 75,
    hurtForSelf: o.reading.x >= 50 && o.reading.benevolence < 50,
    paid: o.reading.sacrifice >= 75,
  }));
  const [before, after] = art ?? [step.scene.still, step.scene.still];
  return { id, act, you, scene: step.scene, options: shuffle(options, random), before, after };
}
export type Round = ReturnType<typeof open>;
export type Option = Round['options'][number];

/** Five scenes from each part, from different worlds where possible, skipping scenes from last time. */
export function deal(skip: string[] = [], random: Random = Math.random): Round[] {
  return ACTS.flatMap(({ scenes }, act) => {
    const fresh = shuffle(scenes, random).sort((a, b) => Number(skip.includes(a.id)) - Number(skip.includes(b.id)));
    const picked: Scenario[] = [];
    const worlds = new Set<string>();
    for (const s of fresh) {
      const world = CHARACTERS.find(c => c.id === s.id)!.universe;
      if (picked.length < PER_ACT && !worlds.has(world)) { picked.push(s); worlds.add(world); }
    }
    for (const s of fresh) if (picked.length < PER_ACT && !picked.includes(s)) picked.push(s);
    return shuffle(picked, random).map(s => open(s, act, random));
  });
}

const HABITS = ['hurtToHelp', 'hurtForSelf', 'paid'] as const;
export type Habit = typeof HABITS[number];

function measure(rounds: Round[], picks: number[]) {
  const chosen = rounds.map((r, i) => r.options[picks[i]]);
  const kind = ACTS.map((_, act) => mean(chosen.filter((_, i) => rounds[i].act === act).map(o => o.kind)));
  const habits = Object.fromEntries(HABITS.map(h => [h, {
    did: chosen.filter(o => o[h]).length,
    chances: rounds.filter(r => r.options.some(o => o[h])).length,
  }])) as Record<Habit, { did: number; chances: number }>;
  const all = (f: (o: Option) => number) => mean(chosen.map(f));
  return {
    kind, habits, overall: all(o => o.kind),
    /** The same things we know about every character. */
    profile: [all(o => o.reading.x), all(o => o.reading.y), all(o => o.reading.malice), all(o => o.reading.selfInterest),
      all(o => o.reading.sacrifice), all(o => o.hurtToHelp ? 100 : 0)],
  };
}
type Measure = ReturnType<typeof measure>;

/** First match wins. The turn between the first and last part is what separates fallen and redeemed. */
export function roleOf({ kind, overall, habits }: Measure): Role {
  const [first, , last] = kind;
  const rate = ({ did, chances }: { did: number; chances: number }) => chances ? did / chances : 0;
  const helpHarm = rate(habits.hurtToHelp);
  if (helpHarm >= .6 && habits.hurtForSelf.did <= 2 && last > .2) return 'antihero';
  if (overall <= .15) return 'monster';
  if (first >= .6 && first - last >= .4) return 'fallen';
  if (last >= .6 && last - first >= .4) return 'redeemed';
  if (overall <= .4) return 'villain';
  if (helpHarm >= .5) return 'antihero';
  if (overall >= .86 && !habits.hurtForSelf.did) return 'pure';
  if (overall >= .64) return 'hero';
  return 'grey';
}

/** A small repeatable random source, so the same answers always give the same result. */
export function seeded(seed: number): Random {
  return () => {
    seed = seed + 0x6D2B79F5 | 0;
    let t = Math.imul(seed ^ seed >>> 15, 1 | seed);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
}

/** An imaginary player with their own values, who answers the way those values point, most of the time. */
export function imagine(rounds: Round[], random: Random): number[] {
  const normal = () => Math.sqrt(-2 * Math.log(1 - random())) * Math.cos(2 * Math.PI * random());
  const warmth = .3 + .7 * normal(), turn = .6 * normal();
  const cares = [normal(), normal(), normal(), normal()];
  return rounds.map(r => {
    const score = r.options.map(({ kind, reading: e }) =>
      (warmth + turn * (r.act - 1)) * 3 * kind + cares[0] * e.benevolence / 50 + cares[1] * e.selfInterest / 50
      + cares[2] * e.sacrifice / 50 + cares[3] * e.benefit / 50 - Math.log(-Math.log(random() || 1e-9)));
    return score.indexOf(Math.max(...score));
  });
}

const vector = (id: string) => {
  const s = HISTORIES[id].summary;
  return [s.position.x, s.position.y, s.malice, s.selfInterest, s.sacrifice, s.harmfulProtection];
};
/** How far each value sits from what is normal in its own group. */
function standard(group: number[][]) {
  const centre = group[0].map((_, k) => mean(group.map(v => v[k])));
  const spread = centre.map((c, k) => Math.max(4, Math.sqrt(mean(group.map(v => (v[k] - c) ** 2)))));
  return (v: number[]) => v.map((n, k) => (n - centre[k]) / spread[k]);
}

type Row = { ids: string[]; player: (profile: number[]) => number[]; spots: number[][]; gaps: (profile: number[]) => number[]; lean: number[] };
let rows: Record<Role, Row> | undefined;
/**
 * For each row: how far a player is from each of its characters. A player is measured against imaginary
 * players in the same row, and a character against their own row, because nobody in a story is average.
 * Without the lean, a character in the middle of a crowded row would take nearly every match.
 */
function reference() {
  if (rows) return rows;
  const random = seeded(7);
  const peers = Object.fromEntries(CAST.map(([, role]) => [role, [] as number[][]])) as Record<Role, number[][]>;
  for (let n = 0; n < 6000; n++) {
    const rounds = deal([], random);
    const other = measure(rounds, imagine(rounds, random));
    peers[roleOf(other)].push(other.profile);
  }
  return rows = Object.fromEntries((Object.keys(peers) as Role[]).map(role => {
    const ids = CAST.filter(([id]) => ROLE_OF[id] === role).map(([id]) => id);
    const player = standard(peers[role]), character = standard(ids.map(vector));
    const spots = ids.map(id => character(vector(id)));
    const gaps = (profile: number[]) => { const me = player(profile); return spots.map(spot => Math.hypot(...spot.map((v, k) => v - me[k]))); };
    const all = peers[role].map(gaps);
    const lean = ids.map(() => 0);
    for (let step = 0; step < 40; step++) {
      const wins = ids.map(() => 0);
      for (const g of all) { const at = g.map((v, i) => v + lean[i]); wins[at.indexOf(Math.min(...at))]++; }
      wins.forEach((w, i) => { lean[i] = Math.max(-1.5, Math.min(1.5, lean[i] + .15 * Math.sign(w * ids.length / all.length - 1) * Math.min(1, Math.abs(w * ids.length / all.length - 1)))); });
    }
    return [role, { ids, player, spots, gaps, lean }];
  })) as Record<Role, Row>;
}

export function judge(rounds: Round[], picks: number[]) {
  const mine = measure(rounds, picks);
  const role = roleOf(mine);
  const { ids, player, spots, gaps, lean } = reference()[role];
  const far = gaps(mine.profile).map((g, i) => g + lean[i]);
  const close = ids.map((id, i) => ({ id, gap: far[i] })).sort((a, b) => a.gap - b.gap).map(c => c.id);
  const chosen = rounds.map((r, i) => ({ ...r, option: r.options[picks[i]] }));
  const place = summarize(chosen.map(c => c.option.reading), 'pooled')!.position;
  // What the two of you share that others in the row do not.
  const me = player(mine.profile), them = spots[ids.indexOf(close[0])];
  const shared = me.map((v, k) => ({ k, high: v > 0, strength: v * them[k] > 0 ? Math.min(Math.abs(v), Math.abs(them[k])) : 0 }))
    .sort((a, b) => b.strength - a.strength)[0];
  // A choice shaped the result if leaving it out would change it, or move you a long way.
  const shaped = chosen.map((c, i) => {
    const rest = measure(rounds.filter((_, j) => j !== i), picks.filter((_, j) => j !== i));
    return { ...c, moved: Math.hypot(...rest.profile.map((v, k) => v - mine.profile[k])) + (roleOf(rest) !== role ? 100 : 0) };
  }).sort((a, b) => b.moved - a.moved).slice(0, 3);
  const opposite = CHARACTERS.map(({ id }) => {
    const { x, y } = HISTORIES[id].summary.position;
    return { id, gap: Math.hypot(x - place.x, y - place.y) };
  }).sort((a, b) => b.gap - a.gap)[0].id;
  return { ...mine, role, close, chosen, place, shaped, opposite, shared: shared.strength > .2 ? shared : undefined };
}
