import { useCallback, useEffect, useMemo, useState, type CSSProperties } from 'react';
import { BY_ID, CHARACTERS, UNIVERSES } from '../data/characters';
import { AXES, fingerprint, level, tierOf, verdict, type Profile, type RankKey } from '../model';
import type { UniverseId } from '../types';
import { MoralMap } from './MoralMap';
import { Portrait } from './Portrait';
import { Rankings } from './Rankings';
import { Emblem } from './Emblems';
import { Atmosphere, Method, Worlds } from './HomeParts';

const U_IDS = Object.keys(UNIVERSES) as UniverseId[];

function Preview({ id, p }: { id: string | null; p: Record<string, Profile> }) {
  // Keep the card out of the way of arcs that run through the bottom-left corner.
  const side = id && p[id].pos.x < 50 && p[id].pos.y < 50 ? ' right' : '';
  if (!id) {
    return (
      <div className="preview intro">
        <b>How to read the map</b>
        <p>Every character sits where their defining moments put them: <em>how far they go</em> left to right, <em>who it's for</em> bottom to top.</p>
        <p className="muted">Hover a face to see their story drawn on the map, one numbered dot per defining moment. Click to open their file.</p>
      </div>
    );
  }
  const c = BY_ID[id];
  const f = fingerprint(p[id]);
  const two = !!(p[id].facePos && p[id].maskPos);
  return (
    <div className={`preview${side}`} style={{ '--c': UNIVERSES[c.universe].color } as CSSProperties}>
      <div className="pv-top">
        <Portrait id={id} className="md" alt={false} />
        <div>
          <small>{UNIVERSES[c.universe].name} · {UNIVERSES[c.universe].medium}</small>
          <b>{c.face}</b>
          <span className="pv-mask">{c.mask}</span>
        </div>
      </div>
      <span className="arch-chip">{p[id].archetype.name}</span>
      <p className="pv-verdict">{verdict(c, p[id])}</p>
      <div className="pv-traits">
        {AXES.slice(0, 4).map((a) => {
          const v = f[a.key], t = tierOf(v);
          return (
            <div key={a.key} title={a.ask}>
              <span>{a.name}</span>
              <i><i style={{ width: `${v}%` }} /></i>
              <em>{level(a.key, v)}</em>
              <b className={`pv-tier ${t}`}>{t}</b>
            </div>
          );
        })}
      </div>
      {/* A key to the drawing on the map behind this card. */}
      <ul className="pv-key" aria-label="How to read the drawing">
        <li>
          <svg viewBox="0 0 38 16" aria-hidden>
            <path d="M7,8 C14,2 24,14 31,8" fill="none" stroke="#ece6dc" strokeWidth="2.5" />
            <circle cx="7" cy="8" r="6" fill="#0d0d12" stroke="#ece6dc" strokeWidth="1.8" />
            <text x="7" y="10.6" fontSize="7.5" fontWeight="800" fill="#ece6dc" textAnchor="middle">1</text>
            <circle cx="31" cy="8" r="6" fill="#e11d2e" stroke="#0d0d12" strokeWidth="1.8" />
            <text x="31" y="10.6" fontSize="7.5" fontWeight="800" fill="#fff" textAnchor="middle">2</text>
          </svg>
          <span><b>Dots</b> = their defining moments, in story order</span>
        </li>
        <li>
          <svg viewBox="0 0 38 16" aria-hidden>
            <defs><linearGradient id="pvk-g"><stop offset="0" stopColor="#ece6dc" /><stop offset="1" stopColor="#e11d2e" /></linearGradient></defs>
            <path d="M3,11 C12,2 24,14 35,5" fill="none" stroke="url(#pvk-g)" strokeWidth="3.5" strokeLinecap="round" />
          </svg>
          <span><b>The line</b> turns red as their choices get darker</span>
        </li>
        <li>
          <svg viewBox="0 0 38 16" aria-hidden>
            <circle cx="9" cy="8" r="6" fill="#0d0d12" stroke="#ece6dc" strokeWidth="2.2" />
            <circle cx="29" cy="8" r="6" fill="#e11d2e" stroke="#0d0d12" strokeWidth="1.8" />
          </svg>
          <span><b>Light ring</b> = the face they show, <b>red</b> = the mask</span>
        </li>
        {two && (
          <li>
            <svg viewBox="0 0 38 16" aria-hidden>
              <line x1="7" y1="8" x2="31" y2="8" stroke="#cfc8bc" strokeWidth="2" strokeDasharray="4 3" />
              <rect x="3" y="4" width="8" height="8" rx="1" transform="rotate(45 7 8)" fill="#0d0d12" stroke="#ece6dc" strokeWidth="1.8" />
              <rect x="27" y="4" width="8" height="8" rx="1" transform="rotate(45 31 8)" fill="#e11d2e" stroke="#0d0d12" strokeWidth="1.8" />
            </svg>
            <span><b>Dashed line</b> = how far apart the two selves are</span>
          </li>
        )}
      </ul>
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
  // A click anywhere outside a face (or a tap off the map on phones) returns to the plain map.
  useEffect(() => {
    const clear = (e: PointerEvent) => { if (!(e.target as Element).closest?.('.token')) setHover(null); };
    // The map's own leave event can be missed (the Leaderboards cue overlaps it), so also check every move.
    const away = (e: PointerEvent) => { if (!(e.target as Element).closest?.('.map, .preview')) setHover(null); };
    addEventListener('pointerdown', clear);
    addEventListener('pointermove', away);
    return () => { removeEventListener('pointerdown', clear); removeEventListener('pointermove', away); };
  }, []);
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
        <div className="mapbox" ref={centre} onPointerLeave={() => setHover(null)}>
          <div className="mapframe">
            <MoralMap profiles={profiles} visible={visible} focus={hover} onPick={open} onHover={setHover} />
            <Atmosphere />
          </div>
          <Preview id={hover} p={profiles} />
        </div>
        <a className="scroll-cue" href="#rankings" onClick={(e) => { e.preventDefault(); document.getElementById('rankings')?.scrollIntoView({ behavior: 'smooth' }); }}>Leaderboards ↓</a>
      </section>

      <main className="wrap">
        <Rankings order={order} profiles={profiles} onPick={open} />
        <Worlds only={only} onSolo={(u) => setHidden(u ? new Set(U_IDS.filter((k) => k !== u)) : new Set())} />
        <Method />
      </main>
    </>
  );
}
