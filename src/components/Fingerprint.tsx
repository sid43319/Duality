import { useMemo } from 'react';
import { firstName } from '../data/characters';
import { AXES, LENS_INFO, fingerprint, lensVerdict, level, verdict, type AxisKey, type Profile } from '../model';
import type { Character } from '../types';
import { lensLine, useTween } from '../lib/live';
import { Radar } from './Radar';

const LENS_KEYS = ['util', 'duty', 'virtue'] as const;

/** How to say "near the top" and "near the bottom" of each trait. */
const SUPER: Record<AxisKey, [string, string]> = {
  ruthless: ['most ruthless', 'least ruthless'],
  selfless: ['most selfless', 'most selfish'],
  defensible: ['most defensible', 'least defensible'],
  split: ['most divided', 'least divided'],
  tragedy: ['most tragic', 'least tragic'],
  contested: ['most contested', 'least contested'],
};

const ord = (n: number) => {
  const t = n % 100, s = ['th', 'st', 'nd', 'rd'];
  return n + (t >= 11 && t <= 13 ? 'th' : s[n % 10] ?? 'th');
};

const tone = (v: number) => (v >= 0.35 ? 'pos' : v <= -0.35 ? 'neg' : 'mid');
const KEYS = AXES.map((a) => a.key);
const rec = (vals: number[]) => Object.fromEntries(KEYS.map((k, i) => [k, vals[i]])) as Record<AxisKey, number>;

/**
 * The verdict, compact: one sentence, the archetype, a radar that speaks in words,
 * and the three philosophers in a line each. It always describes the story as
 * currently counted, and shows what changed when the reader has rewritten it.
 */
export function Verdict({ c, live, canon, profiles, avg, edits, onReset }: {
  c: Character;
  live: Profile;
  canon: Profile;
  profiles: Record<string, Profile>;
  avg: Record<AxisKey, number>;
  /** Plain-words list of what the reader switched off; empty when the story is as told. */
  edits: string[];
  onReset: () => void;
}) {
  const f = fingerprint(live);
  const base = fingerprint(canon);
  const changed = edits.length > 0;
  const shown = rec(useTween(KEYS.map((k) => f[k]), 700));
  const lens = useTween(LENS_KEYS.map((k) => live.lenses[k]), 700);

  const prints = useMemo(() => Object.values(profiles).filter((q) => q.id !== c.id).map(fingerprint), [profiles, c.id]);

  /** "3rd most ruthless of 30", counted from the top unless they sit in the bottom third. */
  const rankLine = (key: AxisKey) => {
    const N = prints.length + 1, v = f[key];
    const above = prints.filter((q) => q[key] > v + 1e-6).length;
    const below = prints.filter((q) => q[key] < v - 1e-6).length;
    const tied = N - above - below > 1;
    const top = below >= N / 3;
    const r = (top ? above : below) + 1;
    const word = SUPER[key][top ? 0 : 1];
    return r === 1 ? `${tied ? 'Joint' : 'The'} ${word} of all ${N}` : `${tied ? 'Joint ' : ''}${ord(r)} ${word} of ${N}`;
  };

  /** Their three traits furthest from the cast average. Lacking a split, tragedy or tension says less, so those lows count for less. */
  const QUIET: AxisKey[] = ['split', 'tragedy', 'contested'];
  const defining = AXES
    .filter((a) => !(a.key === 'defensible' && live.justification === null))
    .map((a) => {
      const z = f[a.key] - avg[a.key];
      return { a, z, weight: Math.abs(z) * (z < 0 && QUIET.includes(a.key) ? 0.6 : 1) };
    })
    .sort((x, y) => y.weight - x.weight)
    .slice(0, 3);

  const archChanged = changed && live.archetype.name !== canon.archetype.name;
  const shifts = changed
    ? AXES.filter((a) => level(a.key, f[a.key]) !== level(a.key, base[a.key]) && !(a.key === 'defensible' && (live.justification === null || canon.justification === null)))
    : [];

  return (
    <section className={`vd${changed ? ' changed' : ''}`} aria-labelledby="vd-title">
      <div className="vd-main">
        <div className="vd-top">
          <h2 id="vd-title" className="vd-kicker">{changed ? 'The verdict, rewritten' : 'The verdict'}</h2>
          {changed && <button className="vd-reset" onClick={onReset}>Restore the story as told</button>}
        </div>

        <div className="vd-arch" aria-live="polite">
          <span className="vd-arch-name" key={live.archetype.name}>{live.archetype.name}</span>
          {archChanged && <span className="vd-was">was {canon.archetype.name}</span>}
        </div>
        <p className="vd-arch-line">{live.archetype.line}</p>
        <p className="vd-line" key={verdict(c, live)}>{verdict(c, live)}</p>

        {changed && (
          <div className="vd-diff" aria-live="polite">
            <span className="vd-diff-h">Without {edits.join(', ')}</span>
            {shifts.length ? (
              <ul>
                {shifts.map((a) => (
                  <li key={a.key}>
                    <small>{a.name}</small>
                    <s>{level(a.key, base[a.key])}</s><i aria-hidden>→</i><b>{level(a.key, f[a.key])}</b>
                  </li>
                ))}
              </ul>
            ) : <p>Every trait keeps its word. {firstName(c)} reads the same without it.</p>}
          </div>
        )}

        <div className="vd-defining" aria-label="Defining traits">
          {defining.map(({ a, z }) => (
            <span key={a.key} className={`vd-chip ${z >= 0 ? 'hi' : 'lo'}`} title={a.ask}>
              <b>{level(a.key, f[a.key])}</b>
              <small>{rankLine(a.key)}</small>
            </span>
          ))}
        </div>

        <ul className="vd-lenses" aria-label="Three schools of philosophy">
          {LENS_KEYS.map((k, i) => (
            <li key={k} className={tone(live.lenses[k])} title={LENS_INFO[k].ask}>
              <span className="vd-lens-name">{LENS_INFO[k].school}</span>
              <span className="vd-lens-meter" aria-hidden><i style={{ left: `${((Math.max(-2, Math.min(2, lens[i])) + 2) / 4) * 100}%` }} /></span>
              <b>{lensVerdict(live.lenses[k])}</b>
              <span className="vd-lens-line">{lensLine(k, live.lenses[k])}</span>
            </li>
          ))}
        </ul>
      </div>

      <figure className="vd-radar">
        <Radar f={shown} at={f} avg={avg} ghost={changed ? base : null} words className="fp-radar"
          never={live.justification === null ? ['defensible'] : []} />
        <figcaption>
          <span><i className="me" />{changed ? 'Rewritten' : firstName(c)}</span>
          {changed && <span><i className="gh" />As told</span>}
          <span><i className="av" />Cast average</span>
        </figcaption>
      </figure>
    </section>
  );
}
