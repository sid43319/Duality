import { useMemo, useRef, useState, type CSSProperties, type KeyboardEvent, type ReactNode } from 'react';
import { BY_ID, UNIVERSES } from '../data/characters';
import { AXES, fingerprint, level, tierOf, type AxisKey, type Profile, type Tier } from '../model';
import { Portrait, useArt } from './Portrait';

/** The five tiers, top to bottom. Cut-offs match tierOf in the model. */
const TIERS: { t: Tier; from: number; to: number; word: string; color: string }[] = [
  { t: 'S', from: 85, to: 100, word: 'Extreme', color: '#e11d2e' },
  { t: 'A', from: 70, to: 84, word: 'High', color: '#f2604f' },
  { t: 'B', from: 50, to: 69, word: 'Medium', color: '#e9b49a' },
  { t: 'C', from: 30, to: 49, word: 'Mild', color: '#a7a3a8' },
  { t: 'D', from: 0, to: 29, word: 'Low', color: '#62616d' },
];

/** What the number one spot means, per trait. */
const TOP: Record<AxisKey, string> = {
  ruthless: 'Goes the furthest',
  selfless: 'Gives the most',
  defensible: 'Easiest to defend',
  split: 'Most divided',
  tragedy: 'Most tragic',
  contested: 'Widest moral contrast',
};
const EMPTY: Record<AxisKey, string> = {
  ruthless: 'Nobody goes this far',
  selfless: 'Nobody gives this much',
  defensible: 'Nobody lands here',
  split: 'Nobody is this split',
  tragedy: 'Nobody lands here',
  contested: 'Nobody lands here',
};

/** Small glyphs so each trait tab is recognisable at a glance. */
const ICON: Record<AxisKey, ReactNode> = {
  ruthless: <path d="M4 20 L15 9 M13 5 l6 6 M15 3 l6 6 l-2 2 l-6 -6 z M3 17 l4 4" />,
  selfless: <path d="M12 20 C5 15 3 11.5 3 8.5 A4.5 4.5 0 0 1 12 6.5 A4.5 4.5 0 0 1 21 8.5 C21 11.5 19 15 12 20 Z" />,
  defensible: <path d="M12 3 v17 M7 20 h10 M5 6 h14 M5 6 l-3 7 h6 z M19 6 l-3 7 h6 z" />,
  split: <><circle cx="12" cy="12" r="8.5" /><path d="M12 3.5 v17 M12 3.5 A8.5 8.5 0 0 1 12 20.5 Z" fill="currentColor" /></>,
  tragedy: <path d="M12 20 C5 15 3 11.5 3 8.5 A4.5 4.5 0 0 1 12 6.5 A4.5 4.5 0 0 1 21 8.5 C21 11.5 19 15 12 20 Z M12 6.5 l-2 4 l3 2 l-2 4" />,
  contested: <path d="M3 5 h11 v7 h-6 l-3 3 v-3 h-2 z M10 15 h5 l3 3 v-3 h3 v-7 h-4" />,
};

interface Entry { id: string; v: number }

/** Spread dots that would overlap on the scale into up to four lanes. */
function lanes(list: Entry[]): Record<string, number> {
  const last = [-99, -99, -99, -99];
  const out: Record<string, number> = {};
  [...list].sort((a, b) => a.v - b.v).forEach(({ id, v }) => {
    let lane = last.findIndex((x) => v - x >= 2.4);
    if (lane < 0) lane = last.indexOf(Math.min(...last));
    last[lane] = v;
    out[id] = lane;
  });
  return out;
}

function Leader({ e, axis, onPick }: { e: Entry; axis: (typeof AXES)[number]; onPick: (id: string) => void }) {
  const c = BY_ID[e.id];
  const url = useArt(e.id, 'full');
  const word = level(axis.key, e.v);
  return (
    <button className="lb-lead" style={{ '--c': UNIVERSES[c.universe].color } as CSSProperties} onClick={() => onPick(e.id)}
      aria-label={`${TOP[axis.key]}: ${c.face}, ${word}, ${e.v} out of 100. Open their file.`}>
      <span className="lb-lead-art" aria-hidden="true">
        {url ? <img key={e.id} src={url} alt="" draggable={false} /> : <Portrait id={e.id} className="lb-pt" alt={false} />}
      </span>
      <span className="lb-lead-txt" key={e.id}>
        <small>{TOP[axis.key]}</small>
        <b>{c.face}</b>
        <span className="lb-lead-uni">{UNIVERSES[c.universe].name}</span>
        <span className="lb-score"><em>{word}</em> {e.v} / 100</span>
      </span>
    </button>
  );
}

export function Rankings({ profiles, onPick }: {
  /** Legacy prop from the old four-list board; the tiers are computed here from the fingerprints. */
  order?: unknown;
  profiles: Record<string, Profile>;
  onPick: (id: string) => void;
}) {
  const [key, setKey] = useState<AxisKey>('ruthless');
  const [hot, setHot] = useState<string | null>(null);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  const prints = useMemo(
    () => Object.values(profiles).filter((p) => BY_ID[p.id]).map((p) => ({ id: p.id, f: fingerprint(p) })),
    [profiles],
  );
  const axis = AXES.find((a) => a.key === key)!;
  const ranked: Entry[] = useMemo(
    () => prints
      .map(({ id, f }) => ({ id, v: Math.round(f[key]) }))
      .sort((a, b) => b.v - a.v || BY_ID[a.id].face.localeCompare(BY_ID[b.id].face)),
    [prints, key],
  );
  const lane = useMemo(() => lanes(ranked), [ranked]);
  const byTier = useMemo(() => {
    const g = Object.fromEntries(TIERS.map((t) => [t.t, [] as Entry[]])) as Record<Tier, Entry[]>;
    ranked.forEach((e) => g[tierOf(e.v)].push(e));
    return g;
  }, [ranked]);

  const onTabKey = (e: KeyboardEvent, i: number) => {
    const n = AXES.length;
    const j = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? (i + 1) % n
      : e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? (i - 1 + n) % n
      : e.key === 'Home' ? 0 : e.key === 'End' ? n - 1 : null;
    if (j === null) return;
    e.preventDefault();
    setKey(AXES[j].key);
    tabs.current[j]?.focus();
  };


  return (
    <section className="lb" id="rankings" aria-labelledby="lb-title">
      <header className="lb-head">
        <span className="lb-eyebrow">The leaderboard</span>
        <h2 id="lb-title">Who goes furthest? <span>Who is the most torn?</span></h2>
        <p>Pick a trait. Every character lands in a tier, from <b className="lb-s">S</b> at the top to <b>D</b> at the bottom. Click a face to open their file.</p>
      </header>

      <div className="lb-tabs" role="tablist" aria-label="Rank by trait">
        {AXES.map((a, i) => (
          <button key={a.key} ref={(el) => { tabs.current[i] = el; }} role="tab" id={`lb-tab-${a.key}`}
            aria-selected={a.key === key} aria-controls="lb-panel" tabIndex={a.key === key ? 0 : -1}
            className={`lb-tab${a.key === key ? ' on' : ''}`} onClick={() => setKey(a.key)} onKeyDown={(e) => onTabKey(e, i)}>
            <svg viewBox="0 0 24 24" aria-hidden="true">{ICON[a.key]}</svg>
            <span>{a.name}</span>
          </button>
        ))}
      </div>

      <div className="lb-panel" id="lb-panel" role="tabpanel" aria-labelledby={`lb-tab-${key}`}>
        <div className="lb-intro">
          <div className="lb-ask">
            <small>{axis.name}</small>
            <h3 key={key}>{axis.ask}</h3>
            {key === 'contested' && <p>Two things raise this score. The lenses can disagree about one act, or praise one choice and condemn another. It measures our readings of the story, not a fan vote.</p>}
            <div className="lb-scale" aria-hidden="true">
              <div className="lb-bar">
                {TIERS.map((t) => (
                  <span key={t.t} className="lb-seg" style={{ left: `${t.from}%`, width: `${(t.t === 'S' ? 100 : t.to + 1) - t.from}%`, '--t': t.color } as CSSProperties}>
                    {t.t}
                  </span>
                ))}
                {ranked.map((e) => (
                  <i key={e.id} className={`lb-dot${hot === e.id ? ' on' : ''}`}
                    style={{ left: `${e.v}%`, '--lane': lane[e.id], '--c': UNIVERSES[BY_ID[e.id].universe].color } as CSSProperties} />
                ))}
              </div>
              <div className="lb-ends"><span>{axis.lo}</span><span>{axis.hi}</span></div>
            </div>
          </div>
          {ranked[0] && <Leader e={ranked[0]} axis={axis} onPick={onPick} />}
        </div>

        <div className="lb-rows" key={key}>
          {TIERS.map((t) => {
            const list = byTier[t.t];
            return (
              <div key={t.t} className={`lb-row${list.length ? '' : ' empty'}`} style={{ '--t': t.color } as CSSProperties}
                role="group" aria-label={`${t.t} tier, ${t.word.toLowerCase()} ${axis.name.toLowerCase()}, ${t.from} to ${t.to} out of 100`}>
                <div className="lb-tier" aria-hidden="true">
                  <b>{t.t}</b>
                  <small>{t.word}</small>
                  <span className="lb-range">{t.t === 'D' ? 'under 30' : `${t.from}+`}</span>
                </div>
                {list.length ? (
                  <ol className="lb-faces">
                    {list.map((e) => {
                      const c = BY_ID[e.id];
                      const word = level(key, e.v);
                      return (
                        <li key={e.id} style={{ '--i': ranked.indexOf(e) } as CSSProperties}>
                          <button className={`lb-face${hot === e.id ? ' on' : ''}`} onClick={() => onPick(e.id)}
                            onPointerEnter={() => setHot(e.id)} onPointerLeave={() => setHot(null)}
                            onFocus={() => setHot(e.id)} onBlur={() => setHot(null)}
                            aria-label={`${c.face}: ${word}, ${e.v} out of 100. Open their file.`}>
                            <Portrait id={e.id} className="lb-pt" alt={false} />
                            <span className="lb-name">{c.face}</span>
                            <span className="lb-word">{word}</span>
                            <span className="lb-tip" aria-hidden="true"><em>{word}</em> {e.v} / 100</span>
                          </button>
                        </li>
                      );
                    })}
                  </ol>
                ) : (
                  <p className="lb-none">{EMPTY[key]}</p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
