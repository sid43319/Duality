import { useEffect, useMemo, useState, type CSSProperties, type MouseEvent } from 'react';
import { CHARACTERS, UNIVERSES } from '../data/characters';
import { type Profile, type RankKey } from '../model';
import type { UniverseId } from '../types';
import { MoralMap } from './MoralMap';
import { StoryDetails } from './Arc';
import { Rankings } from './Rankings';
import { Emblem } from './Emblems';
import { Atmosphere, Feature, Method, Spotlight, Worlds } from './HomeParts';

const U_IDS = Object.keys(UNIVERSES) as UniverseId[];

/** True while the media query matches; follows resizes. */
function useMedia(q: string) {
  const [on, setOn] = useState(() => typeof matchMedia !== 'undefined' && matchMedia(q).matches);
  useEffect(() => {
    const m = matchMedia(q);
    const f = () => setOn(m.matches);
    f();
    m.addEventListener('change', f);
    return () => m.removeEventListener('change', f);
  }, [q]);
  return on;
}

const jump = (id: string) => (e: MouseEvent) => {
  e.preventDefault();
  document.getElementById(id)?.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
};

export function Home({ profiles, order, open }: {
  profiles: Record<string, Profile>;
  order: Record<RankKey, string[]>;
  open: (id: string) => void;
}) {
  const [period, setPeriod] = useState<'Whole story' | 'First choice' | 'Last choice'>('Whole story');
  const plotted = useMemo(() => Object.fromEntries(CHARACTERS.map(({ id }) => {
    const p = profiles[id];
    const pos = period === 'Whole story' ? p.pos : p.arc[period === 'First choice' ? 0 : p.arc.length - 1];
    return [id, { ...p, pos }];
  })), [period, profiles]);
  const [story, setStory] = useState(CHARACTERS[0].id);
  const [beacon, setBeacon] = useState<string | null>(null);
  const phone = useMedia('(max-width: 700px)');
  const [hidden, setHidden] = useState<Set<UniverseId>>(new Set());
  const visible = useMemo(() => new Set(CHARACTERS.filter((c) => !hidden.has(c.universe)).map((c) => c.id)), [hidden]);
  const toggle = (u: UniverseId) => setHidden((h) => { const n = new Set(h); if (n.has(u)) n.delete(u); else n.add(u); return n; });
  // The one world shown on its own, if the filter is down to exactly one.
  const only = hidden.size === U_IDS.length - 1 ? U_IDS.find((u) => !hidden.has(u)) ?? null : null;
  const solo = (u: UniverseId) => setHidden((h) =>
    h.size === U_IDS.length - 1 && !h.has(u) ? new Set() : new Set(U_IDS.filter((k) => k !== u)));
  const ring = `conic-gradient(${U_IDS.map((u, i) => `${UNIVERSES[u].color} ${(i / U_IDS.length) * 100}% ${((i + 1) / U_IDS.length) * 100}%`).join(', ')})`;

  return (
    <>
      <section className="home">
        <header className="topbar">
          <a className="brand" href="#/"><span>DUAL</span><span>ITY</span></a>
          <nav className="topnav" aria-label="Sections">
            <a href="#/worlds">Worlds</a>
            <a href="#spotlight" onClick={jump('spotlight')}>Spotlight</a>
            <a href="#rankings" onClick={jump('rankings')}>Leaderboard</a>
          </nav>
          <a className="btn red quiz-cta" href="#/quiz">Take the test</a>
          <nav className="chips" aria-label="Filter by universe">
            {U_IDS.map((u) => (
              <button key={u} className={`chip${hidden.has(u) ? ' off' : ''}`} style={{ '--c': UNIVERSES[u].color } as CSSProperties}
                onClick={() => toggle(u)} onDoubleClick={() => solo(u)} aria-pressed={!hidden.has(u)}
                title={`${UNIVERSES[u].name}: ${UNIVERSES[u].medium}. Click to toggle, double-click to show only this.`}>
                <Emblem u={u} />
                <span>{UNIVERSES[u].name}</span>
                <span className="kind">{UNIVERSES[u].kind}</span>
              </button>
            ))}
            {hidden.size > 0 && <button className="chip all" onClick={() => setHidden(new Set())}>Show all</button>}
          </nav>
        </header>

        <div className="stage">
          <aside className="hook">
            <span className="eyebrow">The moral map of fiction’s split souls</span>
            <h1>Every hero has a second face.</h1>
            <p className="hook-sub">
              {CHARACTERS.length} heroes and villains from films, anime, TV, books and games, placed by the choices they <em>made</em>.
              Select a face to explore their story.
            </p>
            <Feature onShow={setBeacon} />
            <p className="mkey">
              <span><i className="k-x" aria-hidden />Left to right: <b>how far they go</b></span>
              <span><i className="k-y" aria-hidden />Bottom to top: <b>who it’s for</b></span>
              <span><i className="k-ring" style={{ background: ring }} aria-hidden />Ring colour: <b>their world</b></span>
              <span><i className="k-spot" aria-hidden />Big, ringed faces: <b>spotlight</b></span>
            </p>
          </aside>

          <div className="mapcol">
            <div className="map-period" role="group" aria-label="Which choices to plot">
              {(['Whole story', 'First choice', 'Last choice'] as const).map((label) => (
                <button key={label} aria-pressed={period === label} onClick={() => setPeriod(label)}>{label}</button>
              ))}
            </div>
            <div className="mapbox">
              <div className={`mapframe${phone ? ' compact' : ''}`}>
                <MoralMap profiles={plotted} visible={visible} focus={null} onPick={open} onHover={setStory} explore compact={phone} beacon={beacon} />
                <Atmosphere />
              </div>
              {phone && <p className="map-hint">Tap a face to see who it is. Tap again to open their file.</p>}
            </div>
          </div>
        </div>
        <a className="scroll-cue" href="#spotlight" onClick={jump('spotlight')}>Spotlight and leaderboard ↓</a>
      </section>

      <main className="wrap">
        <Spotlight profiles={profiles} />
        <StoryDetails period={period} visible={visible} selected={story} select={setStory} profiles={profiles} />
        <Rankings order={order} profiles={profiles} onPick={open} />
        <Worlds only={only} onSolo={(u) => setHidden(u ? new Set(U_IDS.filter((k) => k !== u)) : new Set())} />
        <Method />
      </main>
    </>
  );
}
