import { useEffect, useMemo, useState, type CSSProperties } from 'react';
import { BY_ID, CHARACTERS, UNIVERSES, firstName } from '../data/characters';
import { AXES, LENS_INFO, fingerprint, lensVerdict, nearest, verdict, type AxisKey, type Profile } from '../model';
import { MoralMap } from './MoralMap';
import { Portrait, initials, useArt } from './Portrait';
import { Radar } from './Radar';
import { MomentCard, Trajectory } from './Story';
import { Backdrop } from './Theme';

const LENS_KEYS = ['util', 'duty', 'virtue'] as const;

function SplitPortrait({ id }: { id: string }) {
  const c = BY_ID[id];
  const faceArt = useArt(id, 'heroFace');
  const maskArt = useArt(id, 'heroMask');
  const own = !!maskArt && maskArt !== faceArt;
  return (
    <div className="split-portrait">
      {faceArt ? (
        <>
          <img className="half light" src={faceArt} alt="" />
          <img className={`half dark${own ? ' own' : ''}`} src={maskArt ?? faceArt} alt="" />
        </>
      ) : (
        <div className="half mono-art"><span>{initials(c.face)}</span></div>
      )}
      <div className="seam-line" />
    </div>
  );
}

export function CharacterPage({ id, profiles, avg, ranks, open }: {
  id: string;
  profiles: Record<string, Profile>;
  avg: Record<AxisKey, number>;
  ranks: Record<AxisKey, string[]>;
  open: (id: string | null) => void;
}) {
  const c = BY_ID[id];
  const p = profiles[id];
  const u = UNIVERSES[c.universe];
  const f = fingerprint(p);
  const n = c.moments.length;
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);
  const close = useMemo(() => nearest(id, profiles), [id, profiles]);
  const everyone = useMemo(() => new Set(CHARACTERS.map((q) => q.id)), []);
  const idx = CHARACTERS.findIndex((q) => q.id === id);
  const prev = CHARACTERS[(idx - 1 + CHARACTERS.length) % CHARACTERS.length];
  const next = CHARACTERS[(idx + 1) % CHARACTERS.length];

  const go = (d: number) => { setPlaying(false); setStep((s) => Math.max(0, Math.min(n - 1, s + d))); };

  useEffect(() => {
    if (!playing) return;
    const t = setTimeout(() => { if (step >= n - 1) setPlaying(false); else setStep(step + 1); }, 3200);
    return () => clearTimeout(t);
  }, [playing, step, n]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof Element && e.target.closest('input,select,textarea')) return;
      if (e.key === 'ArrowRight') { setPlaying(false); setStep((s) => Math.min(n - 1, s + 1)); }
      if (e.key === 'ArrowLeft') { setPlaying(false); setStep((s) => Math.max(0, s - 1)); }
      if (e.key === 'Escape') open(null);
    };
    addEventListener('keydown', onKey);
    return () => removeEventListener('keydown', onKey);
  }, [n, open]);

  return (
    <div className="cpage" style={{ '--c': u.color } as CSSProperties}>
      <nav className="cnav">
        <button className="back" onClick={() => open(null)}>← The map</button>
        <a className="brand sm" href="#/"><span>DUAL</span><span>ITY</span></a>
        <div className="pn">
          <button onClick={() => open(prev.id)} aria-label={`Previous: ${prev.face}`}><Portrait id={prev.id} className="xs" alt={false} /></button>
          <button onClick={() => open(next.id)} aria-label={`Next: ${next.face}`}><Portrait id={next.id} className="xs" alt={false} /></button>
        </div>
      </nav>

      <Backdrop u={c.universe}>
        <header className="chero">
          <span className="uni-tag">{u.name} <small>{u.sub}</small></span>
          <SplitPortrait id={id} />
          <div className="cnames">
            <div className="fn"><small>The face</small><h1>{c.face}</h1></div>
            <div className="mn"><small>The mask</small><h1>{c.mask}</h1></div>
          </div>
          <div className="chead">
            <span className="arch-chip big">{p.archetype.name}</span>
            <p className="cq">{c.question}</p>
            <p className="wound"><span>The wound</span>{c.wound}</p>
          </div>
        </header>
      </Backdrop>

      <main className="wrap">
        <section className="verdict-sec">
          <div className="radar-box">
            <Radar f={f} avg={avg} />
            <p className="legend"><i className="me" /> {firstName(c)} <i className="av" /> cast average</p>
          </div>
          <div className="vbox">
            <span className="kicker">The verdict</span>
            <p className="vline">{verdict(c, p)}</p>
            <div className="axes">
              {AXES.map((a) => {
                const rank = ranks[a.key].indexOf(id) + 1;
                return (
                  <div key={a.key} className="axis-row">
                    <div><b>{a.name}</b><small>{a.ask}</small></div>
                    <div className="abar"><i style={{ width: `${f[a.key]}%` }} /><span className="avg" style={{ left: `${avg[a.key]}%` }} /></div>
                    <em>{Math.round(f[a.key])}<small>#{rank}</small></em>
                  </div>
                );
              })}
            </div>
            <div className="tribunal">
              {LENS_KEYS.map((k) => {
                const v = p.lenses[k];
                return (
                  <div key={k} className={`judge ${v >= 0.35 ? 'pos' : v <= -0.35 ? 'neg' : 'mid'}`}>
                    <small>{LENS_INFO[k].name}</small>
                    <b>{lensVerdict(v)}</b>
                    <span>{LENS_INFO[k].ask}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <section className="story-sec">
          <div className="sec-head">
            <h2>The story</h2>
            <p>{n} moments that define {firstName(c)}, from light to dark. Pick one, or play them in order.</p>
          </div>
          <Trajectory c={c} step={step} pick={(i) => { setPlaying(false); setStep(i); }} />
          <div className="story-grid">
            <MomentCard c={c} i={step} go={go} playing={playing}
              togglePlay={() => { if (!playing && step === n - 1) setStep(0); setPlaying(!playing); }} />
            <div className="inset">
              <span className="kicker">On the map</span>
              <MoralMap profiles={profiles} visible={everyone} focus={id} step={step} onPick={(q) => q !== id && open(q)} solo />
              <p className="muted">The white dot is {firstName(c)}, the red dot is {c.mask}. Numbers follow the story.</p>
            </div>
          </div>
        </section>

        <section className="close-sec">
          <div className="sec-head"><h2>Closest souls</h2><p>The characters whose fingerprints are most like {firstName(c)}'s.</p></div>
          <div className="close-grid">
            {close.map(({ id: q, match }) => {
              const k = BY_ID[q];
              return (
                <button key={q} className="close-card" onClick={() => open(q)} style={{ '--c': UNIVERSES[k.universe].color } as CSSProperties}>
                  <Portrait id={q} className="lg" alt={false} />
                  <div><small>{UNIVERSES[k.universe].name}</small><b>{k.mask}</b><span>{k.face}</span></div>
                  <em>{match}%<small>match</small></em>
                </button>
              );
            })}
          </div>
        </section>
      </main>
    </div>
  );
}
