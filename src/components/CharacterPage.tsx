import { useEffect, useMemo, useState, type CSSProperties } from 'react';
import { BY_ID, CHARACTERS, UNIVERSES } from '../data/characters';
import { nearest, type AxisKey, type Profile } from '../model';
import { MoralMap } from './MoralMap';
import { Portrait, initials, useArt } from './Portrait';
import { Fingerprint } from './Fingerprint';
import { MomentCard, Trajectory } from './Story';
import { Backdrop } from './Theme';

function SplitPortrait({ id, mini = false }: { id: string; mini?: boolean }) {
  const c = BY_ID[id];
  const faceArt = useArt(id, 'heroFace');
  const maskArt = useArt(id, 'heroMask');
  const own = !!maskArt && maskArt !== faceArt;
  return (
    <div className={`split-portrait${mini ? ' mini' : ''}`}>
      {faceArt ? (
        <>
          <img className="half light" src={faceArt} alt="" />
          <img className={`half dark${own ? ' own' : ''}`} src={maskArt ?? faceArt} alt="" />
        </>
      ) : (
        <div className="half mono-art"><span>{initials(c.face)}</span></div>
      )}
      <div className="seam-line" />
      {!mini && <><span className="sp-tag l">The face</span><span className="sp-tag r">The mask</span></>}
    </div>
  );
}

/** A kindred character: their split portrait, who they are, and how close a match. */
function SoulCard({ id, match, rank, archetype, onOpen }: { id: string; match: number; rank: number; archetype: string; onOpen: () => void }) {
  const k = BY_ID[id];
  const uu = UNIVERSES[k.universe];
  return (
    <button className="soul" onClick={onOpen} style={{ '--c': uu.color, '--d': `${rank * 0.08}s` } as CSSProperties} aria-label={`${k.face}, ${match}% match`}>
      <div className="soul-art">
        <SplitPortrait id={id} mini />
        <span className="soul-rank">{String(rank + 1).padStart(2, '0')}</span>
        <span className="soul-arch">{archetype}</span>
      </div>
      <div className="soul-body">
        <small className="soul-uni">{uu.name} <i>{uu.medium}</i></small>
        <b>{k.face}</b>
        <span className="soul-mask"><i>The mask</i>{k.mask}</span>
        <div className="soul-match">
          <div className="sm-bar"><i style={{ width: `${match}%` }} /></div>
          <em>{match}%<small>match</small></em>
        </div>
      </div>
    </button>
  );
}

/** The previous or next character's file, as a wide cinematic link. */
function NextFile({ id, dir, onOpen }: { id: string; dir: 'prev' | 'next'; onOpen: () => void }) {
  const k = BY_ID[id];
  const art = useArt(id, dir === 'prev' ? 'heroFace' : 'heroMask');
  return (
    <button className={`nf ${dir}`} onClick={onOpen} style={{ '--c': UNIVERSES[k.universe].color } as CSSProperties}>
      {art && <img src={art} alt="" />}
      <span className="nf-txt">
        <small>{dir === 'prev' ? '← Previous file' : 'Next file →'}</small>
        <b>{k.face}</b>
        <span>{UNIVERSES[k.universe].name}</span>
      </span>
    </button>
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
          <button onClick={() => open(prev.id)} aria-label={`Previous: ${prev.face}`} title={prev.face}><Portrait id={prev.id} className="xs" alt={false} /></button>
          <button onClick={() => open(next.id)} aria-label={`Next: ${next.face}`} title={next.face}><Portrait id={next.id} className="xs" alt={false} /></button>
        </div>
        <i className="cnav-progress" aria-hidden />
      </nav>

      <Backdrop u={c.universe} cine>
        <header className="chero">
          <div className="hero-top">
            <span className="chap-mark"><b>I</b>The split</span>
            <span className="uni-tag"><b>{u.name}</b><i>{u.medium}</i></span>
          </div>
          <SplitPortrait id={id} />
          <div className="cnames">
            <div className="fn"><small>The face</small><h1>{c.face}</h1></div>
            <div className="mn"><small>The mask</small><p className="mname">{c.mask}</p></div>
          </div>
          <div className="titlecard">
            <span className="tc-label">Archetype</span>
            <p className="tc-arch"><i aria-hidden />{p.archetype.name}<i aria-hidden /></p>
            <p className="tc-line">{p.archetype.line}</p>
            <div className="tc-grid">
              <p className="cq"><span>The question</span>{c.question}</p>
              <p className="wound"><span>The wound</span>{c.wound}</p>
            </div>
          </div>
          <button className="hero-cue" onClick={() => document.querySelector('.cpage main')?.scrollIntoView({ behavior: 'smooth' })}>
            Open the file <span aria-hidden>↓</span>
          </button>
        </header>
      </Backdrop>

      <main className="wrap">
        <Fingerprint id={id} profiles={profiles} avg={avg} ranks={ranks} />

        <section className="story-sec">
          <div className="sec-head">
            <h2>The story</h2>
            <p>{n} moments that define {c.face}, placed from light (top) to dark (bottom). Pick one, or play them in order.</p>
          </div>
          <Trajectory c={c} step={step} pick={(i) => { setPlaying(false); setStep(i); }} />
          <div className="story-grid">
            <MomentCard c={c} i={step} go={go} playing={playing}
              togglePlay={() => { if (!playing && step === n - 1) setStep(0); setPlaying(!playing); }} />
            <div className="inset">
              <span className="kicker">On the map</span>
              <MoralMap profiles={profiles} visible={everyone} focus={id} step={step} onPick={(q) => q !== id && open(q)} solo />
              <p className="muted">Where {c.face} stands among the whole cast. The trail follows the story, moment by moment.</p>
            </div>
          </div>
        </section>

        <section className="close-sec">
          <div className="sec-head"><h2>Kindred souls</h2><p>The characters, from any story, whose moral fingerprints sit closest to {c.face}'s.</p></div>
          <div className="close-grid">
            {close.map(({ id: q, match }, r) => (
              <SoulCard key={q} id={q} match={match} rank={r} archetype={profiles[q].archetype.name} onOpen={() => open(q)} />
            ))}
          </div>
        </section>

        <nav className="next-files" aria-label="More characters">
          <NextFile id={prev.id} dir="prev" onOpen={() => open(prev.id)} />
          <NextFile id={next.id} dir="next" onOpen={() => open(next.id)} />
        </nav>
      </main>
    </div>
  );
}
