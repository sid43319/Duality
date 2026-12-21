import { useEffect, useMemo, useRef, useState, type CSSProperties } from 'react';
import { BY_ID, CHARACTERS, UNIVERSES } from '../data/characters';
import type { Profile } from '../model';
import type { UniverseId } from '../types';
import { Emblem } from './Emblems';
import { Portrait, initials, useArt, useImg } from './Portrait';

/* ───────── Atmosphere: drifting light on the bone side, embers on the red side ───────── */

/** A deterministic scatter, so the particles look hand-placed and never change between renders. */
const rng = (seed: number) => () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;

/** One repeating tile of soft dots, painted once as a CSS background and then only moved. */
function tile(seed: number, n: number, size: number, dot: (r: () => number) => [string, number]) {
  const r = rng(seed);
  return Array.from({ length: n }, () => {
    // Keep each dot clear of the tile edge so it never gets cut in half.
    const x = Math.round(12 + r() * (size - 24)), y = Math.round(12 + r() * (size - 24));
    const [col, rad] = dot(r);
    return `radial-gradient(circle at ${x}px ${y}px, ${col} 0, ${col} ${(rad * 0.35).toFixed(1)}px, ${col.replace(/[\d.]+\)$/, '0)')} ${rad.toFixed(1)}px)`;
  }).join(',');
}

const LAYERS = {
  m1: tile(5, 9, 300, (r) => [`rgba(176, 140, 72, ${(0.35 + r() * 0.3).toFixed(2)})`, 2.5 + r() * 2]),
  m2: tile(9, 7, 460, (r) => [`rgba(150, 118, 60, ${(0.2 + r() * 0.2).toFixed(2)})`, 5 + r() * 4]),
  e1: tile(13, 8, 320, (r) => [`rgba(255, ${Math.round(90 + r() * 80)}, 60, ${(0.55 + r() * 0.4).toFixed(2)})`, 3 + r() * 2]),
  e2: tile(21, 6, 480, (r) => [`rgba(255, ${Math.round(60 + r() * 60)}, 50, ${(0.3 + r() * 0.3).toFixed(2)})`, 6 + r() * 4]),
};

/**
 * Sits over the map with pointer events off. Each layer is a tall strip of a repeating tile that
 * slides up by exactly one tile and loops, so the browser only moves pixels it already painted.
 */
export function Atmosphere() {
  const t = (k: keyof typeof LAYERS, size: number) => ({ backgroundImage: LAYERS[k], backgroundSize: `${size}px ${size}px`, '--t': `${size}px` } as CSSProperties);
  return (
    <div className="atmo" aria-hidden>
      <div className="atmo-l">
        <i className="shaft" />
        <i className="drift d1" style={t('m1', 300)} />
        <i className="drift d2" style={t('m2', 460)} />
      </div>
      <div className="atmo-r">
        <i className="sway"><i className="drift e1" style={t('e1', 320)} /></i>
        <i className="drift e2" style={t('e2', 480)} />
        <i className="heat" />
      </div>
    </div>
  );
}

/* ───────── Split art: the face in bone, the mask in blood, one seam ───────── */

export function SplitArt({ id, className = '' }: { id: string; className?: string }) {
  const c = BY_ID[id];
  const face = useArt(id, 'heroFace');
  const mask = useArt(id, 'heroMask');
  const own = !!mask && mask !== face;
  return (
    <span className={`splitart ${className}`} style={{ '--c': UNIVERSES[c.universe].color } as CSSProperties} aria-hidden>
      {face ? (
        <>
          <img className="sa-l" src={face} alt="" draggable={false} />
          <img className={`sa-r${own ? ' own' : ''}`} src={mask ?? face} alt="" draggable={false} />
        </>
      ) : (
        <span className="sa-mono">{initials(c.face)}</span>
      )}
      <i className="sa-seam" />
    </span>
  );
}

/* ───────── Spotlight: the headline cases ───────── */

const SPOT_DEFAULT = ['bruce', 'joker', 'harvey', 'peter', 'gwen', 'norman', 'lelouch', 'matt', 'ayanokoji', 'anakin', 'zuko', 'maul', 'clark'];
/** Spotlight characters in roster order; before the data flags anyone, the default list stands in. */
export const SPOTLIGHT: string[] = CHARACTERS.some((c) => c.spotlight)
  ? CHARACTERS.filter((c) => c.spotlight).map((c) => c.id)
  : SPOT_DEFAULT.filter((id) => BY_ID[id]);

const reduced = () => typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;

/** The landing hook's featured character: one split portrait and the question their story asks. Rotates on its own. */
export function Feature({ onShow }: { onShow?: (id: string | null) => void }) {
  const [i, setI] = useState(() => Math.floor(Math.random() * Math.max(1, SPOTLIGHT.length)));
  const [paused, setPaused] = useState(false);
  const n = SPOTLIGHT.length;
  useEffect(() => {
    if (paused || n < 2 || reduced()) return;
    const t = setTimeout(() => setI((k) => (k + 1) % n), 7000);
    return () => clearTimeout(t);
  }, [i, paused, n]);
  if (!n) return null;
  const id = SPOTLIGHT[i % n];
  const c = BY_ID[id];
  const u = UNIVERSES[c.universe];
  const go = (d: number) => setI((k) => (k + d + n) % n);
  return (
    <div className="feature" style={{ '--c': u.color } as CSSProperties}
      onPointerEnter={() => { setPaused(true); onShow?.(id); }} onPointerLeave={() => { setPaused(false); onShow?.(null); }}
      onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}>
      <a className="ft-card" href={`#/${id}`} key={id} aria-label={`${c.face}, ${c.mask}. ${c.question} Open their file.`}>
        <SplitArt id={id} className="ft-art" />
        <span className="ft-tags"><span>The face</span><span>The mask</span></span>
        <span className="ft-body">
          <small><Emblem u={c.universe} size={12} /> {u.name}{c.versions?.length ? ` · ${c.versions.length} tellings` : ''}</small>
          <b>{c.face}</b>
          <span className="ft-mask">and {c.mask}</span>
          <q>{c.question}</q>
          <span className="ft-go">Open the file <span aria-hidden>→</span></span>
        </span>
      </a>
      <div className="ft-nav">
        <button onClick={() => go(-1)} aria-label="Previous spotlight character">‹</button>
        <span className="ft-dots" aria-hidden>
          {SPOTLIGHT.map((s, k) => <i key={s} className={k === i % n ? 'on' : ''} />)}
        </span>
        <button onClick={() => go(1)} aria-label="Next spotlight character">›</button>
      </div>
    </div>
  );
}

/** A row of split portraits for every spotlight character. */
export function Spotlight({ profiles }: { profiles: Record<string, Profile> }) {
  const row = useRef<HTMLOListElement>(null);
  const scroll = (d: number) => row.current?.scrollBy({ left: d * row.current.clientWidth * 0.8, behavior: reduced() ? 'auto' : 'smooth' });
  if (!SPOTLIGHT.length) return null;
  return (
    <section className="spot" id="spotlight" aria-labelledby="spot-title">
      <div className="sec-head">
        <span className="eyebrow">The spotlight</span>
        <h2 id="spot-title">{SPOTLIGHT.length} people with two faces</h2>
        <p>The headline cases: heroes and villains whose biggest choices split them in two, followed across every film, show and game they appear in.</p>
        <span className="spot-arrows">
          <button onClick={() => scroll(-1)} aria-label="Scroll back">‹</button>
          <button onClick={() => scroll(1)} aria-label="Scroll on">›</button>
        </span>
      </div>
      <ol className="spot-row" ref={row}>
        {SPOTLIGHT.map((id, k) => {
          const c = BY_ID[id];
          const u = UNIVERSES[c.universe];
          return (
            <li key={id} style={{ '--c': u.color, '--i': k } as CSSProperties}>
              <a className="spot-card" href={`#/${id}`}>
                <SplitArt id={id} className="sc-art" />
                <span className="sc-arch">{profiles[id]?.archetype.name}</span>
                <span className="spotlight-body">
                  <small><Emblem u={c.universe} size={12} /> {u.name}</small>
                  <b>{c.face}</b>
                  <span className="sc-mask">{c.mask}</span>
                  <q>{c.question}</q>
                  {c.versions && c.versions.length > 1 && (
                    <span className="sc-ver" title={c.versions.join(' · ')}>
                      <b>{c.versions.length} tellings</b> {c.versions.slice(0, 2).join(' · ')}{c.versions.length > 2 ? ` · +${c.versions.length - 2} more` : ''}
                    </span>
                  )}
                </span>
              </a>
            </li>
          );
        })}
      </ol>
    </section>
  );
}

/* ───────── The worlds ───────── */

const U_IDS = Object.keys(UNIVERSES) as UniverseId[];
const NUM = ['No', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten', 'Eleven', 'Twelve'];
export const count = (n: number) => NUM[n] ?? String(n);

function World({ u, active, onSolo }: { u: UniverseId; active: boolean; onSolo: () => void }) {
  const scene = useImg(`backdrops/${u}`);
  const U = UNIVERSES[u];
  const ids = useMemo(() => CHARACTERS.filter((c) => c.universe === u).map((c) => c.id), [u]);
  return (
    <div className={`world${active ? ' on' : ''}`} style={{ '--c': U.color } as CSSProperties}>
      {scene && <img className="w-scene" src={scene} alt="" loading="lazy" draggable={false} />}
      <span className="w-veil" />
      <span className="w-top">
        <span className="w-badge"><Emblem u={u} size={22} /></span>
        <span className="w-kind">{U.medium}</span>
      </span>
      <span className="w-body">
        <a className="w-link" href={`#/world/${u}`}><b>{U.name}</b></a>
        <small>{U.sub}</small>
        <span className="w-faces">
          {ids.map((id, i) => <span style={{ "--i": i } as CSSProperties} key={id} title={BY_ID[id].face} className={SPOTLIGHT.includes(id) ? 'sp' : ''}><Portrait id={id} className="wf" alt={false} /></span>)}
          <strong>{ids.length} characters</strong>
        </span>
        <span className="w-names">{ids.map((id) => BY_ID[id].face).join(' · ')}</span>
      </span>
      <span className="w-foot">
        <span className="w-go">See the web <span aria-hidden>→</span></span>
        <button className="w-solo" onClick={onSolo} aria-pressed={active}>{active ? 'Show all on map' : 'Only these on the map'}</button>
      </span>
    </div>
  );
}

export function Worlds({ only, onSolo }: { only: UniverseId | null; onSolo: (u: UniverseId | null) => void }) {
  return (
    <section className="worlds" id="worlds">
      <div className="sec-head">
        <h2>{count(U_IDS.length)} worlds</h2>
        <p>Anime, films, cartoons, live-action TV, books and games. Open a world to see how its people connect, or show only its characters on the map.</p>
      </div>
      <div className="wgrid">
        {U_IDS.map((u) => (
          <World key={u} u={u} active={only === u} onSolo={() => {
            onSolo(only === u ? null : u);
            scrollTo({ top: 0, behavior: reduced() ? 'auto' : 'smooth' });
          }} />
        ))}
      </div>
    </section>
  );
}

/* ───────── How the model works: four steps, each with a small drawing ───────── */

const BONE = '#ece6dc', RED = '#e11d2e', INK = '#08080b', MUTE = '#9a99a3', LINE = '#2c2c36';

function IlloScore() {
  const rows = [{ y: 66, k: 162 }, { y: 86, k: 92 }, { y: 106, k: 184 }];
  return (
    <svg viewBox="0 0 240 140" aria-hidden>
      <defs><linearGradient id="mw-sl" x1="0" x2="1"><stop offset="0" stopColor={BONE} /><stop offset="1" stopColor={RED} /></linearGradient></defs>
      <rect x="20" y="12" width="200" height="116" rx="10" fill="#15151b" stroke={LINE} />
      <circle cx="42" cy="36" r="10" fill={BONE} />
      <rect x="60" y="28" width="74" height="7" rx="3.5" fill="#3a3a45" />
      <rect x="60" y="40" width="46" height="5" rx="2.5" fill={LINE} />
      {/* three philosophers, three verdicts */}
      <g strokeWidth="2.4" strokeLinecap="round" fill="none">
        <circle cx="166" cy="36" r="9" fill="#1d1d24" stroke={BONE} /><path d="M162 36l3 3 5-6" stroke={BONE} />
        <circle cx="188" cy="36" r="9" fill="#1d1d24" stroke={RED} /><path d="M184.5 32.5l7 7M191.5 32.5l-7 7" stroke={RED} />
        <circle cx="210" cy="36" r="9" fill="#1d1d24" stroke={MUTE} /><path d="M205.5 36h9" stroke={MUTE} />
      </g>
      {rows.map(({ y, k }, i) => (
        <g key={y}>
          <line x1="36" x2="204" y1={y} y2={y} stroke={LINE} strokeWidth="5" strokeLinecap="round" />
          <line x1="36" x2={k} y1={y} y2={y} stroke="url(#mw-sl)" strokeWidth="5" strokeLinecap="round" />
          <circle className={`knob k${i}`} cx={k} cy={y} r="6.5" fill={BONE} stroke={INK} strokeWidth="2" />
        </g>
      ))}
    </svg>
  );
}

function IlloPlace() {
  // Two independent scales, showing which direction each score moves a character.
  return (
    <svg viewBox="0 0 240 140" aria-hidden>
      <rect x="20" y="12" width="200" height="116" rx="10" fill="#241219" />
      <path d="M120 12H30Q20 12 20 22V118Q20 128 30 128H120Z" fill={BONE} />
      <path d="M120 12V128" stroke={RED} strokeWidth="2" />
      <path d="M20 70H220" stroke={MUTE} strokeDasharray="3 4" />
      <g fill={INK} fontSize="10" fontWeight="800">
        <text x="32" y="31">MOTIVE ↑</text>
        <text x="32" y="116">HARM →</text>
      </g>
      <g transform="translate(158 43)" fill="none" stroke="#85e0ee">
        <circle className="pulse" r="15" strokeWidth="2" />
        <circle r="9" fill="#85e0ee" />
        <circle cy="-2" r="3" fill={INK} />
        <path d="M-5 6Q0 -2 5 6" fill={INK} />
      </g>
    </svg>
  );
}

function IlloPrint() {
  const cx = 120, cy = 72, R = 54;
  const at = (i: number, v: number) => { const a = -Math.PI / 2 + (i / 6) * Math.PI * 2; return `${(cx + Math.cos(a) * R * v).toFixed(1)},${(cy + Math.sin(a) * R * v).toFixed(1)}`; };
  const poly = (vs: number[]) => vs.map((v, i) => at(i, v)).join(' ');
  const a = [0.92, 0.5, 0.72, 0.96, 0.62, 0.42], b = [0.8, 0.58, 0.6, 0.84, 0.74, 0.34];
  return (
    <svg viewBox="0 0 240 140" aria-hidden>
      {[1, 0.66, 0.33].map((k) => <polygon key={k} points={poly(Array(6).fill(k))} fill="none" stroke={LINE} strokeWidth="1.4" />)}
      {Array.from({ length: 6 }, (_, i) => { const [x, y] = at(i, 1).split(','); return <line key={i} x1={cx} y1={cy} x2={x} y2={y} stroke={LINE} strokeWidth="1.2" />; })}
      <polygon points={poly(b)} fill="none" stroke={BONE} strokeWidth="2" strokeDasharray="4 4" opacity=".7" />
      <polygon points={poly(a)} fill="rgba(225,29,46,.28)" stroke={RED} strokeWidth="2.5" strokeLinejoin="round" />
      {a.map((v, i) => { const [x, y] = at(i, v).split(','); return <circle key={i} cx={x} cy={y} r="3.6" fill={RED} stroke={INK} strokeWidth="1.5" />; })}
    </svg>
  );
}

function IlloTension() {
  // Three ethical readings of two choices, from disapproval to approval.
  return (
    <svg viewBox="0 0 240 140" aria-hidden>
      {[0, 1].map((i) => (
        <g key={i} transform={`translate(${20 + i * 104} 12)`}>
          <rect width="96" height="116" rx="10" fill="#15151b" stroke={LINE} />
          <text x="48" y="21" textAnchor="middle" fontSize="10" fontWeight="800" fill={BONE}>CHOICE {i + 1}</text>
          <path d="M10 66H86" stroke={MUTE} />
          {(i ? [-24, -32, -16] : [32, -16, 16]).map((v, j) => (
            <rect key={j} x={18 + 22 * j} y={66 - Math.max(0, v)} width="16" height={Math.abs(v)} rx="2" fill={v > 0 ? '#85e0ee' : '#ff5363'} />
          ))}
        </g>
      ))}
    </svg>
  );
}

const STEPS = [
  { t: 'The choices', p: 'We pick defining scenes and rate each choice for harm, motive, pressure, personal cost and importance. The ratings reflect one reading of the story.', I: IlloScore },
  { t: 'The compass', p: 'Only harm and motive set a character’s position. We average each score across their choices, giving more weight to the moments that define them most.', I: IlloPlace },
  { t: 'Six traits', p: 'The fingerprint shows ruthlessness, selflessness, defensibility, split self, tragedy and moral tension. Similar shapes help you find characters who make similar choices.', I: IlloPrint },
  { t: 'Moral tension', p: 'We judge each choice separately by its outcome, duty and character. Tension rises when these readings disagree on one choice or reverse across choices. Fans don’t vote on the score.', I: IlloTension },
];

export function Method() {
  return (
    <section className="method">
      <div className="sec-head">
        <h2>How the model works</h2>
        <p>How a character’s choices shape their position and six traits.</p>
      </div>
      <ol className="msteps">
        {STEPS.map(({ t, p, I }, i) => (
          <li key={t} className="mstep">
            <div className="m-illo"><I /></div>
            <span className="m-n">{String(i + 1).padStart(2, '0')}</span>
            <b>{t}</b>
            <p>{p}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
