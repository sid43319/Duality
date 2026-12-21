import { useCallback, useEffect, useMemo, useRef, useState, type CSSProperties } from 'react';
import { BY_ID, CHARACTERS, UNIVERSES, firstName } from '../data/characters';
import { nearest, type AxisKey, type Profile } from '../model';
import type { Character } from '../types';
import { effects as effectsOf, included, liveProfile, prefixProfiles } from '../lib/live';
import { Portrait, initials, useArt, useImg } from './Portrait';
import { Verdict } from './Fingerprint';
import { LiveCompass, Standing, StoryCard, Trajectory, versionInk } from './Story';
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

/** One telling of the character, as a portrait card that can be switched in or out of the verdict. */
function Telling({ c, i, name, count, on, onlyOn, toggle, only }: {
  c: Character; i: number; name: string; count: number; on: boolean; onlyOn: boolean;
  toggle: () => void; only: () => void;
}) {
  const art = useImg(`characters/versions/${c.id}-${i + 1}`);
  const fallback = useArt(c.id, 'face');
  const ink = versionInk(c, name) ?? 'var(--c)';
  return (
    <li className={`tell${on ? '' : ' off'}${art ? '' : ' stand-in'}`} style={{ '--v': ink, '--d': `${i * 0.06}s` } as CSSProperties}>
      <button className="tell-main" onClick={toggle} aria-pressed={on} disabled={on && onlyOn}
        title={on && onlyOn ? 'At least one telling has to count.' : on ? `Leave out ${name}` : `Count ${name}`}>
        <span className="tell-art">
          {(art ?? fallback) ? <img src={art ?? fallback!} alt="" /> : <span className="tell-mono">{initials(c.face)}</span>}
          <span className="tell-check" aria-hidden>{on ? '✓' : ''}</span>
        </span>
        <span className="tell-txt">
          <b>{name}</b>
          <small>{count} {count === 1 ? 'moment' : 'moments'}{on ? '' : ' left out'}</small>
        </span>
      </button>
      <button className="tell-only" onClick={only} disabled={onlyOn}>Only this</button>
    </li>
  );
}

const quote = (t: string) => `“${t}”`;

export function CharacterPage({ id, profiles, avg, open }: {
  id: string;
  profiles: Record<string, Profile>;
  avg: Record<AxisKey, number>;
  ranks?: Record<AxisKey, string[]>;
  open: (id: string | null) => void;
}) {
  const c = BY_ID[id];
  const canon = profiles[id];
  const u = UNIVERSES[c.universe];
  const n = c.moments.length;
  const versions = c.versions?.filter((v) => c.moments.some((m) => m.source === v)) ?? [];
  const spot = !!c.spotlight;

  const [off, setOff] = useState<ReadonlySet<number>>(new Set());
  const [offV, setOffV] = useState<ReadonlySet<string>>(new Set());
  const [step, setStep] = useState(0);
  const [inStory, setInStory] = useState(false);

  const on = useMemo(() => included(c, off, offV), [c, off, offV]);
  const counted = on.filter(Boolean).length;
  const live = useMemo(() => liveProfile(c, on), [c, on]);
  const prefix = useMemo(() => prefixProfiles(c, on), [c, on]);
  const fx = useMemo(() => c.moments.map((_, i) => effectsOf(c, i, on, i ? prefix[i - 1] : null, prefix[i])), [c, on, prefix]);
  const edited = off.size > 0 || offV.size > 0;

  const close = useMemo(() => nearest(id, profiles), [id, profiles]);

  const idx = CHARACTERS.findIndex((q) => q.id === id);
  const prev = CHARACTERS[(idx - 1 + CHARACTERS.length) % CHARACTERS.length];
  const next = CHARACTERS[(idx + 1) % CHARACTERS.length];

  /* ── What the reader has rewritten, in words ── */
  const edits = useMemo(() => {
    const out = [...offV].map((v) => v);
    c.moments.forEach((m, i) => { if (off.has(i) && !(m.source && offV.has(m.source))) out.push(quote(m.title)); });
    const struck = n - counted;
    return out.length > 3 ? [`${struck} of ${n} moments`] : out;
  }, [c, off, offV, n, counted]);

  const reset = useCallback(() => { setOff(new Set()); setOffV(new Set()); }, []);
  const toggleMoment = (i: number) => {
    const m = c.moments[i];
    const t = new Set(off);
    if (on[i]) t.add(i);
    else {
      t.delete(i);
      // Putting back a moment from a telling that is switched off brings that telling back, with only this moment.
      if (m.source && offV.has(m.source)) {
        const w = new Set(offV); w.delete(m.source); setOffV(w);
        c.moments.forEach((q, j) => { if (j !== i && q.source === m.source) t.add(j); });
      }
    }
    setOff(t);
  };
  const vCount = (v: string) => c.moments.filter((m) => m.source === v).length;
  const vOn = (v: string) => !offV.has(v);
  const onVersions = versions.filter(vOn);
  /** Apply a new set of switched-off tellings, as long as something is left to judge. */
  const applyVersions = (nextOff: Set<string>) => {
    const t = new Set(off);
    c.moments.forEach((q, i) => { if (q.source && !nextOff.has(q.source) && offV.has(q.source)) t.delete(i); });
    if (!included(c, t, nextOff).some(Boolean)) return;
    setOffV(nextOff); setOff(t);
  };
  const toggleVersion = (v: string) => { const t = new Set(offV); if (t.has(v)) t.delete(v); else t.add(v); applyVersions(t); };
  const onlyVersion = (v: string) => {
    // Isolating a telling must also work when its last individual choice was removed.
    setOff(new Set([...off].filter((i) => c.moments[i].source !== v)));
    setOffV(new Set(versions.filter((x) => x !== v)));
  };

  /* ── Scrolling through the story moves the model ── */
  const cards = useRef<(HTMLElement | null)[]>([]);
  const storyRef = useRef<HTMLElement>(null);
  useEffect(() => {
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) if (e.isIntersecting) setStep(Number((e.target as HTMLElement).dataset.step));
    }, { rootMargin: '-42% 0px -52% 0px' });
    cards.current.forEach((el) => el && io.observe(el));
    const sec = storyRef.current;
    const io2 = new IntersectionObserver(([e]) => setInStory(e.isIntersecting), { rootMargin: '-30% 0px -40% 0px' });
    if (sec) io2.observe(sec);
    return () => { io.disconnect(); io2.disconnect(); };
  }, [n]);

  const goTo = useCallback((i: number) => {
    const el = cards.current[Math.max(0, Math.min(n - 1, i))];
    el?.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth', block: 'center' });
  }, [n]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof Element && e.target.closest('input,select,textarea')) return;
      if (e.key === 'ArrowRight') goTo(step + 1);
      if (e.key === 'ArrowLeft') goTo(step - 1);
      if (e.key === 'Escape') open(null);
    };
    addEventListener('keydown', onKey);
    return () => removeEventListener('keydown', onKey);
  }, [step, goTo, open]);

  const now = prefix[step];
  const before = step > 0 ? prefix[step - 1] : null;
  const trail = prefix.slice(0, step + 1).filter((p, i) => on[i] && p).map((p) => p!.pos);
  const m = c.moments[step];

  return (
    <div className={`cpage${spot ? ' is-spot' : ''}`} style={{ '--c': u.color } as CSSProperties}>
      <nav className="cnav">
        <div className="cnav-l">
          <button className="back" onClick={() => open(null)}>← The map</button>
        </div>
        <a className="brand sm" href="#/"><span>DUAL</span><span>ITY</span></a>
        <div className="cnav-r">
          <div className="pn">
            <button onClick={() => open(prev.id)} aria-label={`Previous: ${prev.face}`} title={prev.face}><Portrait id={prev.id} className="xs" alt={false} /></button>
            <button onClick={() => open(next.id)} aria-label={`Next: ${next.face}`} title={next.face}><Portrait id={next.id} className="xs" alt={false} /></button>
          </div>
        </div>
        <i className="cnav-progress" aria-hidden />
      </nav>

      <Backdrop u={c.universe} cine>
        <header className="chero">
          <div className="hero-top">
            {spot ? <span className="spot-tag"><i aria-hidden />Spotlight file</span> : <span className="chap-mark">Character file</span>}
            <span className="uni-tag"><b>{u.name}</b><i>{u.medium}</i></span>
          </div>
          <div className="hero-frame">
            <SplitPortrait id={id} />
            <div className="cnames">
              <div className="fn"><small>The face</small><h1>{c.face}</h1></div>
              <div className="mn"><small>The mask</small><p className="mname">{c.mask}</p></div>
            </div>
          </div>
          <div className="titlecard">
            <p className="cq"><span>The question</span>{c.question}</p>
            <p className="wound"><span>The wound</span>{c.wound}</p>
          </div>
          <button className="hero-cue" onClick={() => document.getElementById('file')?.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' })}>
            Open the file <span aria-hidden>↓</span>
          </button>
        </header>
      </Backdrop>

      <main className="wrap" id="file">
        {versions.length > 1 && (
          <section className="tellings" aria-labelledby="tell-title">
            <div className="sec-head">
              <h2 id="tell-title">Every {firstName(c)}</h2>
              <p>{firstName(c)} is judged across {versions.length} tellings. Switch one off, or keep only one, and the verdict below recalculates from what is left.</p>
            </div>
            <ul className="tell-grid">
              {versions.map((v) => (
                <Telling key={v} c={c} i={c.versions!.indexOf(v)} name={v} count={vCount(v)} on={vOn(v)} onlyOn={onVersions.length === 1 && vOn(v)}
                  toggle={() => toggleVersion(v)} only={() => onlyVersion(v)} />
              ))}
            </ul>
          </section>
        )}

        {live && <Verdict c={c} live={live} canon={canon} profiles={profiles} avg={avg} edits={edits} onReset={reset} />}

        <section className="story-sec" ref={storyRef} aria-labelledby="story-title">
          <div className="sec-head">
            <h2 id="story-title">The story</h2>
            <p>{n} choices that define {c.face}{versions.length > 1 ? ' across different tellings' : ''}. Scroll through them and watch the map react. Remove a choice to see how the verdict changes. Some images illustrate the setting or character.</p>
          </div>
          <Trajectory c={c} step={step} on={on} pick={goTo} />

          <div className="story-grid">
            <ol className="spine">
              {c.moments.map((_, i) => (
                <li key={i}>
                  <StoryCard c={c} i={i} on={on[i]} active={i === step} effects={fx[i]} spot={spot || !!c.extended}
                    canToggle={counted > 1} toggle={() => toggleMoment(i)} cardRef={(el) => { cards.current[i] = el; }} />
                </li>
              ))}
            </ol>
            <aside className={`live${inStory ? ' in' : ''}`} aria-label="Where they stand now">
              <div className="live-in">
                <LiveCompass c={c} profiles={profiles} trail={trail} at={now?.pos ?? null} end={(live ?? canon).pos}
                  moment={on[step] ? { x: m.means, y: m.ends } : null} side={m.side} />
                <Standing c={c} now={now} before={before} i={step} count={n} counted={counted} effects={on[step] ? fx[step] : []}
                  final={live} canon={canon} edited={edited} />
              </div>
            </aside>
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
