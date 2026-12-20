import { useCallback, useMemo, useState, type CSSProperties } from 'react';
import { CHARACTERS, UNIVERSES } from '../data/characters';
import { type Profile, type RankKey } from '../model';
import type { UniverseId } from '../types';
import { MoralMap } from './MoralMap';
import { StoryDetails } from './Arc';
import { Rankings } from './Rankings';
import { Emblem } from './Emblems';
import { Atmosphere, Method, Worlds } from './HomeParts';

const U_IDS = Object.keys(UNIVERSES) as UniverseId[];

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
  // On phones the map pans sideways: open it on the seam between light and dark.
  const centre = useCallback((el: HTMLDivElement | null) => { if (el) el.scrollLeft = (el.scrollWidth - el.clientWidth) / 2; }, []);
  const [hidden, setHidden] = useState<Set<UniverseId>>(new Set());
  const visible = useMemo(() => new Set(CHARACTERS.filter((c) => !hidden.has(c.universe)).map((c) => c.id)), [hidden]);
  const toggle = (u: UniverseId) => setHidden((h) => { const n = new Set(h); if (n.has(u)) n.delete(u); else n.add(u); return n; });
  // The one world shown on its own, if the filter is down to exactly one.
  const only = hidden.size === U_IDS.length - 1 ? U_IDS.find((u) => !hidden.has(u)) ?? null : null;
  const solo = (u: UniverseId) => setHidden((h) =>
    h.size === Object.keys(UNIVERSES).length - 1 && !h.has(u) ? new Set() : new Set((Object.keys(UNIVERSES) as UniverseId[]).filter((k) => k !== u)));

  return (
    <>
      <section className="home">
        <header className="topbar">
          <a className="brand" href="#/"><span>DUAL</span><span>ITY</span></a>
          <a className="btn red quiz-cta" href="#/quiz">Take the test</a>
          <nav className="chips" aria-label="Filter by universe">
            {(Object.keys(UNIVERSES) as UniverseId[]).map((u) => (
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
        <div className="mapintro">
          <h1>{CHARACTERS.length} characters from anime, films, cartoons, TV, books and games, placed by what they actually did.</h1>
          <p className="mkey">
            <span><i className="k-x" aria-hidden />Left to right: <b>how far they go</b></span>
            <span><i className="k-y" aria-hidden />Bottom to top: <b>who it's for</b></span>
            <span><i className="k-ring" aria-hidden />Ring colour: <b>their world</b></span>
          </p>
        </div>
        <div className="map-period" role="group" aria-label="Which choices to plot">
          {(['Whole story', 'First choice', 'Last choice'] as const).map((label) => (
            <button key={label} aria-pressed={period === label} onClick={() => setPeriod(label)}>{label}</button>
          ))}
        </div>
        <div className="mapbox" ref={centre}>
          <div className="mapframe">
            <MoralMap profiles={plotted} visible={visible} focus={null} onPick={open} onHover={setStory} />
            <Atmosphere />
          </div>
        </div>
        <a className="scroll-cue" href="#rankings" onClick={(e) => { e.preventDefault(); document.getElementById('rankings')?.scrollIntoView({ behavior: 'smooth' }); }}>Leaderboards ↓</a>
      </section>

      <main className="wrap">
        <StoryDetails period={period} visible={visible} selected={story} select={setStory} profiles={profiles} />
        <Rankings order={order} profiles={profiles} onPick={open} />
        <Worlds only={only} onSolo={(u) => setHidden(u ? new Set(U_IDS.filter((k) => k !== u)) : new Set())} />
        <Method />
      </main>
    </>
  );
}
