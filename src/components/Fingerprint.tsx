import { useMemo } from 'react';
import { BY_ID } from '../data/characters';
import { AXES, LENS_INFO, fingerprint, lensVerdict, level, tierOf, verdict, type AxisKey, type Profile } from '../model';
import { Radar } from './Radar';

const LENS_KEYS = ['util', 'duty', 'virtue'] as const;

/** How to say "near the top" and "near the bottom" of each trait. */
const SUPER: Record<AxisKey, [string, string]> = {
  ruthless: ['most ruthless', 'least ruthless'],
  selfless: ['most selfless', 'most selfish'],
  defensible: ['most defensible', 'least defensible'],
  split: ['most divided', 'least divided'],
  tragedy: ['most tragic', 'least tragic'],
  contested: ['highest in moral tension', 'lowest in moral tension'],
};

const ord = (n: number) => {
  const t = n % 100, s = ['th', 'st', 'nd', 'rd'];
  return n + (t >= 11 && t <= 13 ? 'th' : s[n % 10] ?? 'th');
};

const tone = (v: number) => (v >= 0.35 ? 'pos' : v <= -0.35 ? 'neg' : 'mid');

export function Fingerprint({ id, profiles, avg, ranks }: {
  id: string;
  profiles: Record<string, Profile>;
  avg: Record<AxisKey, number>;
  ranks: Record<AxisKey, string[]>;
}) {
  const c = BY_ID[id];
  const p = profiles[id];
  const f = fingerprint(p);

  const prints = useMemo(() => Object.fromEntries(Object.values(profiles).map((q) => [q.id, fingerprint(q)])), [profiles]);

  /** "3rd most ruthless of 25", counted from the top unless they sit in the bottom third. Ties are shared. */
  const rankLine = (key: AxisKey) => {
    const list = ranks[key], N = list.length, v = f[key];
    const above = list.filter((q) => prints[q][key] > v + 1e-6).length;
    const below = list.filter((q) => prints[q][key] < v - 1e-6).length;
    const tied = N - above - below > 1;
    const top = below >= N / 3;
    const r = (top ? above : below) + 1;
    const word = SUPER[key][top ? 0 : 1];
    const lead = tied ? 'Joint ' : '';
    return r === 1 ? `${tied ? 'Joint' : 'The'} ${word} of all ${N}` : `${lead}${ord(r)} ${word} of ${N}`;
  };

  /** Their three traits furthest from the cast average. Lacking a split, tragedy or debate says less, so those lows count for less. */
  const QUIET: AxisKey[] = ['split', 'tragedy', 'contested'];
  const defining = AXES
    .filter((a) => !(a.key === 'defensible' && p.justification === null))
    .map((a) => {
      const z = f[a.key] - avg[a.key];
      return { a, z, weight: Math.abs(z) * (z < 0 && QUIET.includes(a.key) ? 0.6 : 1) };
    })
    .sort((x, y) => y.weight - x.weight)
    .slice(0, 3);

  const moralMean = (m: typeof c.moments[number]) => (m.util + m.duty + m.virtue) / 3;
  const readings = [...c.moments].sort((a, b) => moralMean(a) - moralMean(b));
  const low = readings[0], high = readings[readings.length - 1];

  return (
    <section className="fp" aria-labelledby="fp-title">
      <div className="sec-head">
        <h2 id="fp-title">Moral fingerprint</h2>
        <p>Six traits, each scored 0 to 100 from {c.moments.length} key moments in the story. The dashed line and the white tick show the average across the cast.</p>
      </div>

      <div className="fp-summary">
        <div className="fp-arch">
          <span className="fp-label">Archetype</span>
          <span className="fp-arch-chip">{p.archetype.name}</span>
          <small>{p.archetype.line}</small>
        </div>
        <div className="fp-verdict">
          <span className="fp-label">The verdict</span>
          <p>{verdict(c, p)}</p>
          <div className="fp-defining" aria-label="Defining traits">
            <span className="fp-label">Defining traits</span>
            <div>
              {defining.map(({ a, z }) => (
                <span key={a.key} className={`fp-chip ${z >= 0 ? 'hi' : 'lo'}`}>
                  <b>{level(a.key, f[a.key])}</b>
                  <small>{rankLine(a.key)}</small>
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="fp-body">
        <figure className="fp-radar-box">
          <Radar f={f} avg={avg} className="fp-radar" />
          <figcaption className="fp-legend">
            <span><i className="me" />{c.face}</span>
            <span><i className="av" />Cast average</span>
            <small>Further from the centre means more of that trait.</small>
          </figcaption>
        </figure>

        <div className="fp-traits">
          {AXES.map((a) => {
            const v = f[a.key], t = tierOf(v);
            const never = a.key === 'defensible' && p.justification === null;
            return (
              <article key={a.key} className="fp-trait">
                <header>
                  <h3>{a.name}</h3>
                  <p>{a.ask}</p>
                </header>
                <div className="fp-level">
                  <strong>{never ? 'Nothing to defend' : level(a.key, v)}</strong>
                  {!never && (
                    <span className={`fp-tier t-${t}`} title={`Tier ${t}. S is 85 to 100, A 70+, B 50+, C 30+, D below 30.`}>
                      <b>{t}</b><span>{Math.round(v)}</span>
                    </span>
                  )}
                </div>
                <div className="fp-meter" role="meter" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(v)}
                  aria-label={`${a.name}: ${Math.round(v)} out of 100, cast average ${Math.round(avg[a.key])}`}>
                  <div className="fp-track"><i style={{ width: `${v}%` }} /></div>
                  <span className="fp-avg" style={{ left: `${avg[a.key]}%` }}><em>avg</em></span>
                </div>
                <div className="fp-ends"><span>{a.lo}</span><span>{a.hi}</span></div>
                <p className="fp-rank">{never ? 'Never truly crosses the line' : rankLine(a.key)}</p>
              </article>
            );
          })}
        </div>
      </div>

      <div className="fp-tribunal">
        <div className="fp-trib-head">
          <h3>Three ways to read the story</h3>
          <p>The compass puts {c.face} at {Math.round(p.pos.x)} for harmful methods and {Math.round(p.pos.y)} for acting for others. More important moments count more. These three interpretations are scored separately and never move the dot.</p>
        </div>
        <div className="fp-judges">
          {LENS_KEYS.map((k) => {
            const v = p.lenses[k];
            return (
              <div key={k} className={`fp-judge ${tone(v)}`}>
                <small>{LENS_INFO[k].name} <span>· {LENS_INFO[k].school}</span></small>
                <p>{LENS_INFO[k].ask}</p>
                <b>{lensVerdict(v)}</b>
                <div className="fp-scale" aria-hidden="true">
                  <i style={{ left: `${((Math.max(-2, Math.min(2, v)) + 2) / 4) * 100}%` }} />
                </div>
                <div className="fp-scale-ends"><span>Condemned</span><span>Vindicated</span></div>
              </div>
            );
          })}
        </div>
        <details className="tension-breakdown">
          <summary>Why {Math.round(p.controversy)}/100 for moral tension?</summary>
          <p><b>Within a choice · {Math.round(p.within)}/100.</b> How far the three readings differ about the same action.</p>
          <p><b>Across choices · {Math.round(p.between)}/100.</b> How much the average judgment varies from moment to moment.
            {moralMean(high) > moralMean(low) && <> “{low.title}” earns the lowest average and “{high.title}” the highest.</>}</p>
          <p>We rate each choice from −2 (condemn) to +2 (praise) through each lens. The score is the spread of all those ratings, weighted by the importance of each choice. We square both components, add them and take the square root.</p>
        </details>
      </div>
    </section>
  );
}
