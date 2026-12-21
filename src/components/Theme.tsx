import type { CSSProperties, ReactNode } from 'react';
import { UNIVERSES } from '../data/characters';
import type { UniverseId } from '../types';
import { useImg } from './Portrait';

/** A deterministic scatter so motifs look hand-placed but never change between renders. */
const rng = (seed: number) => () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;

function Stars({ n = 140, gold = false }: { n?: number; gold?: boolean }) {
  const r = rng(gold ? 7 : 3);
  return (
    <>
      {Array.from({ length: n }, (_, i) => {
        const x = r() * 1600, y = r() * 900, s = r();
        const tw = i % 7 === 0 ? 'tw' : undefined;
        return gold && s > 0.86
          ? <path key={i} className="tw" style={{ animationDelay: `${-s * 4}s` }} d={`M${x},${y - 6}L${x + 1.4},${y - 1.4}L${x + 6},${y}L${x + 1.4},${y + 1.4}L${x},${y + 6}L${x - 1.4},${y + 1.4}L${x - 6},${y}L${x - 1.4},${y - 1.4}Z`} fill="#f4d58d" opacity=".55" />
          : <circle key={i} className={tw} style={tw && { animationDelay: `${-s * 4}s` }} cx={x} cy={y} r={s * 1.4 + 0.3} fill={gold ? '#f4d58d' : '#fff'} opacity={0.15 + s * 0.5} />;
      })}
    </>
  );
}

/** Slanted rain. Drawn twice, one sheet above the other, so the falling loop never shows a seam. */
function Rain({ color, n = 90 }: { color: string; n?: number }) {
  const r = rng(11);
  const sheet = Array.from({ length: n }, (_, i) => {
    const x = r() * 1900, y = r() * 900, l = 30 + r() * 70;
    return <line key={i} x1={x} y1={y} x2={x - l * 0.28} y2={y + l} strokeWidth={0.6 + r() * 1.2} opacity={0.12 + r() * 0.3} />;
  });
  return (
    <g stroke={color} strokeLinecap="round" className="rain">
      <g>{sheet}</g>
      <g transform="translate(252,-900)">{sheet}</g>
    </g>
  );
}

/** Rising sparks for the fire nation. */
function Embers({ color, n = 34 }: { color: string; n?: number }) {
  const r = rng(29);
  return (
    <g className="embers">
      {Array.from({ length: n }, (_, i) => (
        <circle key={i} cx={700 + r() * 900} cy={520 + r() * 420} r={1 + r() * 2.6} fill={color}
          style={{ animationDelay: `${-r() * 9}s`, animationDuration: `${6 + r() * 6}s` } as CSSProperties} />
      ))}
    </g>
  );
}

/** A web anchored in the top-right corner; each ring sags toward the anchor. */
function Web() {
  const cx = 1600, cy = 0, spokes = 13;
  const ang = (i: number) => Math.PI / 2 + (i / (spokes - 1)) * (Math.PI / 2);
  const at = (i: number, rr: number) => [cx + Math.cos(ang(i)) * rr, cy + Math.sin(ang(i)) * rr];
  return (
    <g fill="none" stroke="#fff" opacity=".11" strokeWidth="1.2">
      {Array.from({ length: spokes }, (_, i) => { const [x, y] = at(i, 1900); return <line key={i} x1={cx} y1={cy} x2={x} y2={y} />; })}
      {Array.from({ length: 10 }, (_, k) => {
        const rr = 120 + k * 135;
        let d = `M${at(0, rr).join(',')}`;
        for (let i = 1; i < spokes; i++) {
          const [x0, y0] = at(i - 1, rr), [x1, y1] = at(i, rr);
          const mx = (x0 + x1) / 2, my = (y0 + y1) / 2;
          d += ` Q${mx + (cx - mx) * 0.1},${my + (cy - my) * 0.1} ${x1},${y1}`;
        }
        return <path key={k} d={d} />;
      })}
    </g>
  );
}

const MOTIFS: Record<UniverseId, ReactNode> = {
  // Chess: Lelouch plays the world like a board.
  cg: (
    <>
      <defs><pattern id="chess" width="120" height="120" patternUnits="userSpaceOnUse"><rect width="60" height="60" fill="#fff" opacity=".045" /><rect x="60" y="60" width="60" height="60" fill="#fff" opacity=".045" /></pattern></defs>
      <g className="drift"><rect x="-240" width="2080" height="1020" fill="url(#chess)" transform="skewX(-12)" /></g>
    </>
  ),
  sw: <Stars />,
  // The four nations' rings.
  atla: (
    <g fill="none" stroke="#f0b072" opacity=".14">
      {[0, 1, 2, 3].map((i) => <circle key={i} cx={1180 + (i % 2) * 150} cy={300 + Math.floor(i / 2) * 150} r={120} strokeWidth="2" />)}
      {Array.from({ length: 9 }, (_, i) => <circle key={`r${i}`} cx="1255" cy="375" r={240 + i * 70} strokeWidth="1" />)}
    </g>
  ),
  // Gotham: rain over a skyline.
  bat: (
    <>
      <Rain color="#b9c3d6" />
      <path d="M0,900V760h60v-60h40v80h50V640h30v-40h20v40h30v170h60V700h70v-90h24v90h40v120h50V660h80v80h40V580h20v-50h20v50h30v230h60V720h50v70h70V650h40v-60h30v60h40v170h60V700h50v100h60V630h20v-40h20v40h30v200h60V740h70v60h60V680h50v220Z" fill="#000" opacity=".55" />
    </>
  ),
  dd: <Rain color="#e11d2e" n={110} />,
  spider: <Web />,
  hp: <Stars n={90} gold />,
  // Smallville: the meteor shower that brought him, over a Kansas horizon.
  sv: (
    <>
      <g stroke="#7dff9a" strokeLinecap="round" opacity=".16">
        {Array.from({ length: 14 }, (_, i) => {
          const x = 120 + ((i * 397) % 1500), y = 40 + ((i * 211) % 420), l = 90 + ((i * 53) % 120);
          return <line key={i} x1={x} y1={y} x2={x - l} y2={y + l * 0.55} strokeWidth={1 + (i % 3)} />;
        })}
      </g>
      <path d="M0,900V770C220,745 420,760 640,752S1100,735 1300,748 1520,760 1600,755V900Z" fill="#000" opacity=".5" />
    </>
  ),
  // Classroom ranks: A to D.
  cote: (
    <>
      <defs><pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M40,0H0V40" fill="none" stroke="#fff" opacity=".05" /></pattern></defs>
      <rect width="1600" height="900" fill="url(#grid)" />
      {['A', 'B', 'C', 'D'].map((l, i) => <text key={l} x={1150 + i * 110} y={760 - i * 40} fontFamily="Anton, Impact" fontSize="150" fill="#fff" opacity={0.07 - i * 0.012}>{l}</text>)}
    </>
  ),
};

/**
 * The universe's scene and motif, behind whatever sits on top.
 * `cine` adds the character-page treatment: scroll parallax, a vignette and gently moving motifs.
 */
export function Backdrop({ u, strength = 1, cine = false, children }: { u: UniverseId; strength?: number; cine?: boolean; children?: ReactNode }) {
  const scene = useImg(`backdrops/${u}`);
  return (
    <div className={`backdrop u-${u}${cine ? ' cine' : ''}`} style={{ '--c': UNIVERSES[u].color, '--k': strength } as CSSProperties}>
      {scene && <img className="scene" src={scene} alt="" />}
      <svg className="motif" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" aria-hidden>
        {MOTIFS[u]}
        {cine && u === 'atla' && <Embers color="#ffb066" />}
        {cine && u === 'hp' && <Embers color="#f4d58d" n={20} />}
      </svg>
      <div className="veil" />
      {cine && <div className="vignette" />}
      {children}
    </div>
  );
}
