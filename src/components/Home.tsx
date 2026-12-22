import { useEffect, useMemo, useState, type CSSProperties } from 'react';
import { CHARACTERS, UNIVERSES } from '../data/characters';
import { type Profile, type RankKey } from '../model';
import type { UniverseId } from '../types';
import { MoralMap } from './MoralMap';
import { StoryDetails } from './Arc';
import { Rankings } from './Rankings';
import { Emblem } from './Emblems';
import { Atmosphere, Method, Worlds } from './HomeParts';
import { Edition } from './Edition';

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

export const sections = { spotlight: 'Spotlight', map: 'Map', worlds: 'Worlds', rankings: 'Tier list', method: 'Model' };
export type Section = keyof typeof sections;

export function SectionNav({ active }: { active: Section | null }) {
  return (
    <header className="topbar">
      <a className="brand" href="#/"><span>DUAL</span><span>ITY</span></a>
      <nav className="topnav" aria-label="Sections">
        {Object.entries(sections).map(([key, label]) => (
          <a key={key} href={key === 'spotlight' ? '#/' : '#' + key} aria-current={key === active ? 'page' : undefined}>{label}</a>
        ))}
      </nav>
      <a className="btn red quiz-cta" href="#/quiz">Take the test</a>
    </header>
  );
}

export function Home({ profiles, order, open, section }: {
  section: Section;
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
  const phone = useMedia('(max-width: 700px)');
  const [hidden, setHidden] = useState<Set<UniverseId>>(new Set());
  const visible = useMemo(() => new Set(CHARACTERS.filter((c) => !hidden.has(c.universe)).map((c) => c.id)), [hidden]);
  const toggle = (u: UniverseId) => setHidden((h) => { const n = new Set(h); if (n.has(u)) n.delete(u); else n.add(u); return n; });
  // The one world shown on its own, if the filter is down to exactly one.
  const only = hidden.size === U_IDS.length - 1 ? U_IDS.find((u) => !hidden.has(u)) ?? null : null;
  const solo = (u: UniverseId) => setHidden((h) =>
    h.size === U_IDS.length - 1 && !h.has(u) ? new Set() : new Set(U_IDS.filter((k) => k !== u)));
  const ring = `conic-gradient(${U_IDS.map((u, i) => `${UNIVERSES[u].color} ${(i / U_IDS.length) * 100}% ${((i + 1) / U_IDS.length) * 100}%`).join(', ')})`;

  const [classic, setClassic] = useState(false);
  useEffect(() => setClassic(false), [section]);
  return (
    <main className="home">
      {(section === 'spotlight' || (section === 'map' && !classic)) &&
        <Edition landing={section === 'spotlight'} compact={phone} only={only}
          filter={u => setHidden(u ? new Set(U_IDS.filter(k => k !== u)) : new Set())} />}
      {section === 'map' && <button className="edition-toggle" onClick={() => setClassic(!classic)}>
        {classic ? 'Return to the v3 map' : 'View the original map and story charts (v2)'}
      </button>}
      {section === 'map' && classic && <>
        <section className="stage" id="map" aria-labelledby="map-title">
          <div className="map-head">
            <h2 id="map-title">The moral map</h2>
            <p>How far will they go, and who are they doing it for?</p>
            <div className="map-period" role="group" aria-label="Which choices to plot">
              {(['Whole story', 'First choice', 'Last choice'] as const).map((label) => (
                <button key={label} aria-pressed={period === label} onClick={() => setPeriod(label)}>{label}</button>
              ))}
            </div>
          </div>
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
          <div className="mapcol">
            <div className="mapbox">
              <div className={`mapframe${phone ? ' compact' : ''}`}>
                <MoralMap profiles={plotted} visible={visible} focus={null} onPick={open} onHover={setStory} explore compact={phone} />
                <Atmosphere />
              </div>
              {phone && <p className="map-hint">Tap a face to see who it is. Tap again to open their file.</p>}
            </div>
          </div>
          <p className="mkey">
            <span><i className="k-x" aria-hidden />Left to right: <b>how far they go</b></span>
            <span><i className="k-y" aria-hidden />Bottom to top: <b>who it’s for</b></span>
            <span><i className="k-ring" style={{ background: ring }} aria-hidden />Ring colour: <b>their world</b></span>
            <span><i className="k-spot" aria-hidden />Big, ringed faces: <b>spotlight</b></span>
          </p>
        </section>
        <div className="wrap">
          <StoryDetails period={period} visible={visible} selected={story} select={setStory} profiles={profiles} />
        </div>
      </>}
      {section === 'rankings' && <div className="wrap"><Rankings order={order} profiles={profiles} onPick={open} /></div>}
      {section === 'worlds' && <div className="wrap"><Worlds only={only} onSolo={(u) => {
        setHidden(u ? new Set(U_IDS.filter((k) => k !== u)) : new Set());
        location.hash = 'map';
      }} /></div>}
      {section === 'method' && <div className="wrap"><Method /></div>}
    </main>
  );
}
