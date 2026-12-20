import { useCallback, useMemo, useState, type CSSProperties } from 'react';
import { BY_ID, CHARACTERS, UNIVERSES } from '../data/characters';
import { AXES, fingerprint, verdict, type Profile, type RankKey } from '../model';
import type { UniverseId } from '../types';
import { MoralMap } from './MoralMap';
import { Portrait } from './Portrait';
import { Rankings } from './Rankings';

function Preview({ id, p }: { id: string | null; p: Record<string, Profile> }) {
  // Keep the card out of the way of arcs that run through the bottom-left corner.
  const side = id && p[id].pos.x < 50 && p[id].pos.y < 50 ? ' right' : '';
  if (!id) {
    return (
      <div className="preview intro">
        <b>How to read the map</b>
        <p>Every character sits where their defining moments put them: <em>how far they go</em> left to right, <em>who it's for</em> bottom to top.</p>
        <p className="muted">Hover a face to trace their arc. Click to open their file.</p>
      </div>
    );
  }
  const c = BY_ID[id];
  const f = fingerprint(p[id]);
  return (
    <div className={`preview${side}`} style={{ '--c': UNIVERSES[c.universe].color } as CSSProperties}>
      <div className="pv-top">
        <Portrait id={id} className="md" alt={false} />
        <div>
          <small>{UNIVERSES[c.universe].name}</small>
          <b>{c.face}</b>
          <span className="pv-mask">{c.mask}</span>
        </div>
      </div>
      <span className="arch-chip">{p[id].archetype.name}</span>
      <p>{verdict(c, p[id])}</p>
      <div className="pv-bars">
        {AXES.slice(0, 4).map((a) => (
          <div key={a.key}><span>{a.name}</span><i><i style={{ width: `${f[a.key]}%` }} /></i></div>
        ))}
      </div>
      <span className="pv-go">Click to open their file →</span>
    </div>
  );
}

export function Home({ profiles, order, open }: {
  profiles: Record<string, Profile>;
  order: Record<RankKey, string[]>;
  open: (id: string) => void;
}) {
  const [hover, setHover] = useState<string | null>(null);
  // On phones the map pans sideways: open it on the seam between light and dark.
  const centre = useCallback((el: HTMLDivElement | null) => { if (el) el.scrollLeft = (el.scrollWidth - el.clientWidth) / 2; }, []);
  const [hidden, setHidden] = useState<Set<UniverseId>>(new Set());
  const visible = useMemo(() => new Set(CHARACTERS.filter((c) => !hidden.has(c.universe)).map((c) => c.id)), [hidden]);
  const toggle = (u: UniverseId) => setHidden((h) => { const n = new Set(h); if (n.has(u)) n.delete(u); else n.add(u); return n; });
  const solo = (u: UniverseId) => setHidden((h) =>
    h.size === Object.keys(UNIVERSES).length - 1 && !h.has(u) ? new Set() : new Set((Object.keys(UNIVERSES) as UniverseId[]).filter((k) => k !== u)));

  return (
    <>
      <section className="home">
        <header className="topbar">
          <a className="brand" href="#/"><span>DUAL</span><span>ITY</span></a>
          <p className="strap">The moral map of fiction's split souls</p>
          <a className="btn red quiz-cta" href="#/quiz">Take the test</a>
          <nav className="chips" aria-label="Filter by universe">
            {(Object.keys(UNIVERSES) as UniverseId[]).map((u) => (
              <button key={u} className={`chip${hidden.has(u) ? ' off' : ''}`} style={{ '--c': UNIVERSES[u].color } as CSSProperties}
                onClick={() => toggle(u)} onDoubleClick={() => solo(u)} aria-pressed={!hidden.has(u)} title="Click to toggle, double-click to show only this">
                {UNIVERSES[u].name}
              </button>
            ))}
          </nav>
        </header>
        <div className="mapbox" ref={centre}>
          <MoralMap profiles={profiles} visible={visible} focus={hover} onPick={open} onHover={setHover} />
          <Preview id={hover} p={profiles} />
        </div>
        <a className="scroll-cue" href="#rankings" onClick={(e) => { e.preventDefault(); document.getElementById('rankings')?.scrollIntoView({ behavior: 'smooth' }); }}>Leaderboards ↓</a>
      </section>

      <main className="wrap">
        <Rankings order={order} profiles={profiles} onPick={open} />
        <section className="method">
          <h2>How the model works</h2>
          <div className="mgrid">
            <div><b>Every moment is scored</b><p>How dirty the act was, who it served, how cornered they were, what it cost them and how much it defines them. Three schools of philosophy each pass a verdict on it.</p></div>
            <div><b>Position is computed</b><p>A character's place on the map is the weighted centre of their moments. Their public self and their hidden self each get their own centre.</p></div>
            <div><b>Six-axis fingerprint</b><p>Ruthlessness, selflessness, how defensible their worst acts are, how split they are, how tragic, and how contested. Similar fingerprints, similar souls.</p></div>
            <div><b>Arguable on purpose</b><p>The scores are one fan's reading of canon. Change a number in the data and the whole site recalculates.</p></div>
          </div>
        </section>
      </main>
    </>
  );
}
