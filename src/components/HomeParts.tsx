import { useMemo, type CSSProperties } from 'react';
import { BY_ID, CHARACTERS, UNIVERSES } from '../data/characters';
import type { UniverseId } from '../types';
import { Emblem } from './Emblems';
import { Portrait, useImg } from './Portrait';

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

/* ───────── Eight worlds ───────── */

const U_IDS = Object.keys(UNIVERSES) as UniverseId[];

function World({ u, active, onPick }: { u: UniverseId; active: boolean; onPick: () => void }) {
  const scene = useImg(`backdrops/${u}`);
  const U = UNIVERSES[u];
  const ids = useMemo(() => CHARACTERS.filter((c) => c.universe === u).map((c) => c.id), [u]);
  return (
    <button className={`world${active ? ' on' : ''}`} style={{ '--c': U.color } as CSSProperties} onClick={onPick}
      aria-pressed={active} aria-label={`${U.name}, ${U.medium}. ${active ? 'Show every world on the map' : 'Show only this world on the map'}`}>
      {scene && <img className="w-scene" src={scene} alt="" loading="lazy" draggable={false} />}
      <span className="w-veil" />
      <span className="w-top">
        <span className="w-badge"><Emblem u={u} size={22} /></span>
        <span className="w-kind">{U.medium}</span>
      </span>
      <span className="w-body">
        <b>{U.name}</b>
        <small>{U.sub}</small>
        <span className="w-faces">
          {ids.map((id) => <span key={id} title={BY_ID[id].face}><Portrait id={id} className="wf" alt={false} /></span>)}
        </span>
        <span className="w-names">{ids.map((id) => BY_ID[id].face).join(' · ')}</span>
      </span>
      <span className="w-go">{active ? 'On the map now. Click to show all' : 'Show on the map'} <span aria-hidden>↑</span></span>
    </button>
  );
}

export function Worlds({ only, onSolo }: { only: UniverseId | null; onSolo: (u: UniverseId | null) => void }) {
  return (
    <section className="worlds" id="worlds">
      <div className="sec-head">
        <h2>Eight worlds</h2>
        <p>Anime, films, cartoons, live-action TV, books and a video game. Pick one to see only its characters on the map.</p>
      </div>
      <div className="wgrid">
        {U_IDS.map((u) => (
          <World key={u} u={u} active={only === u} onPick={() => {
            onSolo(only === u ? null : u);
            scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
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
  const pts = [[58, 40, 0], [86, 94, 0], [150, 46, 1], [180, 102, 1], [140, 82, 1]];
  const cx = pts.reduce((a, p) => a + p[0], 0) / pts.length, cy = pts.reduce((a, p) => a + p[1], 0) / pts.length;
  return (
    <svg viewBox="0 0 240 140" aria-hidden>
      <clipPath id="mw-pl"><rect x="20" y="12" width="200" height="116" rx="10" /></clipPath>
      <g clipPath="url(#mw-pl)">
        <rect x="20" y="12" width="100" height="116" fill="#e4ddcf" />
        <rect x="120" y="12" width="100" height="116" fill="#1c0b0f" />
      </g>
      <line x1="120" x2="120" y1="12" y2="128" stroke={RED} strokeWidth="2.5" />
      <g stroke={MUTE} strokeWidth="1.6" strokeDasharray="3 4">
        {pts.map(([x, y]) => <line key={`${x}`} x1={x} y1={y} x2={cx} y2={cy} />)}
      </g>
      {pts.map(([x, y, m], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r="8" fill={m ? RED : BONE} stroke={INK} strokeWidth="2" />
          <text x={x} y={y + 3.4} textAnchor="middle" fontSize="9.5" fontWeight="800" fill={m ? '#fff' : INK}>{i + 1}</text>
        </g>
      ))}
      <circle className="pulse" cx={cx} cy={cy} r="13" fill="none" stroke="#fff" strokeWidth="3" />
      <circle cx={cx} cy={cy} r="5" fill="#fff" />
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

function IlloArgue() {
  return (
    <svg viewBox="0 0 240 140" aria-hidden>
      <rect x="22" y="38" width="74" height="64" rx="10" fill="#15151b" stroke={LINE} />
      <text x="59" y="83" textAnchor="middle" fontFamily="Anton, Impact, sans-serif" fontSize="34" fill={BONE}>72</text>
      <path d="M50 30l9-9 9 9" fill="none" stroke={RED} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M50 110l9 9 9-9" fill="none" stroke="#3a3a45" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M104 70h26" stroke={MUTE} strokeWidth="2.5" strokeLinecap="round" />
      <path d="M124 63l8 7-8 7" fill="none" stroke={MUTE} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      <clipPath id="mw-ar"><rect x="142" y="22" width="78" height="96" rx="8" /></clipPath>
      <g clipPath="url(#mw-ar)">
        <rect x="142" y="22" width="39" height="96" fill="#e4ddcf" />
        <rect x="181" y="22" width="39" height="96" fill="#1c0b0f" />
      </g>
      <line x1="181" x2="181" y1="22" y2="118" stroke={RED} strokeWidth="2" />
      <circle cx="166" cy="88" r="8" fill="none" stroke={MUTE} strokeWidth="2" strokeDasharray="3 3" />
      <path d="M172 82Q186 74 196 56" fill="none" stroke={MUTE} strokeWidth="2" strokeDasharray="3 4" />
      <circle className="pulse" cx="199" cy="50" r="9" fill={RED} stroke={INK} strokeWidth="2" />
    </svg>
  );
}

const STEPS = [
  { t: 'Every moment is scored', p: 'Each defining moment gets five numbers: how dirty the act was, who it served, how cornered they were, what it cost and how much it defines them. Three schools of philosophy each pass a verdict.', I: IlloScore },
  { t: 'Their place is computed', p: 'A character sits at the weighted centre of all their moments. Nobody is placed by hand, so the map only moves when the story does.', I: IlloPlace },
  { t: 'Six traits, one fingerprint', p: 'Ruthlessness, selflessness, how defensible their worst acts are, how split they are, how tragic and how debated. Similar shapes mean similar souls.', I: IlloPrint },
  { t: 'Arguable on purpose', p: "The scores are one fan's reading of canon. Change a single number in the data and the whole site recalculates.", I: IlloArgue },
];

export function Method() {
  return (
    <section className="method">
      <div className="sec-head">
        <h2>How the model works</h2>
        <p>Four steps from a scene in a story to a dot on the map.</p>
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
