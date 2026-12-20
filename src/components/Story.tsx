import { useState, type CSSProperties } from 'react';
import { UNIVERSES } from '../data/characters';
import { lensVerdict, lightOf } from '../model';
import type { Character, Moment } from '../types';
import { smooth } from './MoralMap';
import { useArt, useImg } from './Portrait';

const W = 1200, H = 340, PAD_T = 62, PAD_B = 62;
const Y = (light: number) => PAD_T + (1 - light / 100) * (H - PAD_T - PAD_B);

/** A still for a moment, falling back to the side's portrait. */
function useStill(c: Character, i: number) {
  const side = c.moments[i].side;
  return useImg(`moments/${c.id}-${i + 1}`, `characters/hero/${c.id}-${side}`, `characters/${c.id}`);
}

/** Which self acted, in words, with the name that self goes by. */
export const sideName = (c: Character, m: Moment) => (m.side === 'face' ? c.face : c.mask);

function Node({ c, i, x, y, on, past, pick, peek }: {
  c: Character; i: number; x: number; y: number; on: boolean; past: boolean;
  pick: (i: number) => void; peek: (i: number | null) => void;
}) {
  const real = useImg(`moments/${c.id}-${i + 1}`);
  const face = useArt(c.id, 'face');
  const url = real ?? face;
  const r = on ? 46 : 34;
  const m = c.moments[i];
  return (
    <g className={`snode ${m.side}${on ? ' on' : ''}${past ? ' past' : ''}`} transform={`translate(${x},${y})`}
      onClick={() => pick(i)} onMouseEnter={() => peek(i)} onMouseLeave={() => peek(null)} onFocus={() => peek(i)} onBlur={() => peek(null)}
      tabIndex={0} role="button" aria-pressed={on}
      aria-label={`Moment ${i + 1}: ${m.title}, ${m.side === 'face' ? 'the face' : 'the mask'}`}
      onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), pick(i))}>
      <g className="snode-in" style={{ animationDelay: `${0.35 + i * 0.09}s` }}>
        {on && <circle r={r + 14} className="pulse" />}
        <circle r={r + 5} className="ring" />
        <clipPath id={`sc-${c.id}-${i}`}><circle r={r} /></clipPath>
        {url ? <image href={url} x={-r * (real ? 1.6 : 1)} y={-r} width={r * (real ? 3.2 : 2)} height={r * 2} preserveAspectRatio="xMidYMid slice" clipPath={`url(#sc-${c.id}-${i})`} className={real ? 'shot' : 'shot stand-in'} />
          : <circle r={r} fill="#17171e" />}
        <g transform={`translate(${r * 0.74},${-r * 0.74})`} className="badge"><circle r="13" /><text y="4.5" textAnchor="middle">{i + 1}</text></g>
      </g>
    </g>
  );
}

/** Hover preview for a node: a bigger still and the moment's name. */
function Peek({ c, i, x, y }: { c: Character; i: number; x: number; y: number }) {
  const m = c.moments[i];
  const still = useStill(c, i);
  const real = useImg(`moments/${c.id}-${i + 1}`);
  const n = c.moments.length;
  const below = y < H * 0.5;
  const edge = i === 0 ? ' first' : i === n - 1 ? ' last' : '';
  return (
    <div className={`traj-peek ${m.side}${below ? ' below' : ' above'}${edge}`} style={{ left: `${(x / W) * 100}%`, top: `${(y / H) * 100}%` }} aria-hidden>
      <div className={`pk-img${real ? '' : ' fallback'}`}>{still && <img src={still} alt="" />}</div>
      <div className="pk-txt">
        <span className={`side ${m.side}`}>{m.side === 'face' ? 'The face' : 'The mask'}</span>
        <b>{m.title}</b>
        <small>{m.when}</small>
      </div>
    </div>
  );
}

/** The light/dark trajectory of a character's story, one node per moment. */
export function Trajectory({ c, step, pick }: { c: Character; step: number; pick: (i: number) => void }) {
  const [hover, setHover] = useState<number | null>(null);
  const n = c.moments.length;
  const xs = c.moments.map((_, i) => ((i + 0.5) / n) * W);
  const pts = c.moments.map((m, i) => ({ x: xs[i], y: Y(lightOf(m)) }));
  const line = smooth(pts);
  const area = `${line} L${xs[n - 1]},${H} L${xs[0]},${H} Z`;
  const gid = `tj-${c.id}`;
  return (
    <div className="traj" style={{ '--n': n } as CSSProperties}>
      <div className="traj-stage">
        <svg viewBox={`0 0 ${W} ${H}`} className="traj-svg" role="group" aria-label="How light or dark each moment is, in story order">
          <defs>
            <linearGradient id={`${gid}-bands`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#ece6dc" stopOpacity=".14" /><stop offset=".5" stopColor="#ece6dc" stopOpacity="0" />
              <stop offset=".5" stopColor="#e11d2e" stopOpacity="0" /><stop offset="1" stopColor="#e11d2e" stopOpacity=".2" />
            </linearGradient>
            {/* The line itself shifts from bone to red as the story gets darker. */}
            <linearGradient id={`${gid}-ink`} gradientUnits="userSpaceOnUse" x1="0" y1={PAD_T} x2="0" y2={H - PAD_B}>
              <stop offset="0" stopColor="#ece6dc" /><stop offset=".45" stopColor="#e9cfc6" /><stop offset=".75" stopColor="#f05a66" /><stop offset="1" stopColor="#e11d2e" />
            </linearGradient>
            <linearGradient id={`${gid}-fill`} gradientUnits="userSpaceOnUse" x1="0" y1={PAD_T} x2="0" y2={H}>
              <stop offset="0" stopColor="#ece6dc" stopOpacity=".14" /><stop offset=".7" stopColor="#e11d2e" stopOpacity=".08" /><stop offset="1" stopColor="#e11d2e" stopOpacity="0" />
            </linearGradient>
            <filter id={`${gid}-glow`} x="-10%" y="-40%" width="120%" height="180%"><feGaussianBlur stdDeviation="7" /></filter>
            <clipPath id={`${gid}-lit`}><rect className="lit-rect" x="0" y="0" height={H} width={xs[step]} style={{ width: xs[step] }} /></clipPath>
          </defs>
          <rect width={W} height={H} fill={`url(#${gid}-bands)`} />
          <line x1="0" x2={W} y1={Y(50)} y2={Y(50)} className="mid" />
          <text x="16" y="28" className="lbl">LIGHT</text>
          <text x="16" y={H - 16} className="lbl dark">DARK</text>
          <text x={W - 16} y={Y(50) - 8} className="lbl line-lbl" textAnchor="end">THE LINE</text>
          {xs.map((x, i) => <line key={i} x1={x} x2={x} y1={pts[i].y} y2={H} className={`drop${i === step ? ' on' : ''}`} />)}
          <path d={area} fill={`url(#${gid}-fill)`} className="tarea" />
          <path d={line} className="tline ghost" stroke={`url(#${gid}-ink)`} pathLength={1} />
          <g clipPath={`url(#${gid}-lit)`}>
            <path d={line} className="tglow" stroke={`url(#${gid}-ink)`} filter={`url(#${gid}-glow)`} />
            <path d={line} className="tline lit" stroke={`url(#${gid}-ink)`} pathLength={1} />
          </g>
          {pts.map((q, i) => <Node key={i} c={c} i={i} x={q.x} y={q.y} on={i === step} past={i < step} pick={pick} peek={setHover} />)}
        </svg>
        {hover !== null && hover !== step && <Peek c={c} i={hover} x={pts[hover].x} y={pts[hover].y} />}
      </div>
      <ol className="traj-labels">
        {c.moments.map((m, i) => (
          <li key={i}>
            <button className={`${i === step ? 'on' : ''} ${m.side}`} onClick={() => pick(i)} onMouseEnter={() => setHover(i)} onMouseLeave={() => setHover(null)}>
              <span className="tl-num">{String(i + 1).padStart(2, '0')}</span>
              <b>{m.title}</b><small>{m.when}</small>
            </button>
          </li>
        ))}
      </ol>
    </div>
  );
}

/** Each 0..100 moment score, said in words: five steps from low to high. */
const SCORES = [
  { k: 'means', name: 'Means', ask: 'How dirty were their hands?', words: ['Clean', 'Mostly clean', 'Grey', 'Dirty', 'Very dirty'] },
  { k: 'ends', name: 'Ends', ask: 'Who did it serve?', words: ['For themselves', 'Mostly for themselves', 'Mixed', 'Mostly for others', 'For others'] },
  { k: 'pressure', name: 'Pressure', ask: 'How cornered were they?', words: ['Free choice', 'Some pressure', 'Under pressure', 'Cornered', 'No real choice'] },
  { k: 'cost', name: 'Cost', ask: 'What did it cost them?', words: ['Nothing', 'A little', 'A lot', 'Dearly', 'Everything'] },
] as const;

const step5 = (v: number) => Math.min(4, Math.max(0, Math.floor(v / 20)));

const JUDGES = [['util', 'The utilitarian', 'Judges outcomes'], ['duty', 'The Kantian', 'Judges rules and rights'], ['virtue', 'The virtue ethicist', 'Judges character']] as const;

const tone = (v: number) => (v >= 0.35 ? 'pos' : v <= -0.35 ? 'neg' : 'mid');

export function MomentCard({ c, i, go, playing, togglePlay }: {
  c: Character; i: number; go: (d: number) => void; playing: boolean; togglePlay: () => void;
}) {
  const m: Moment = c.moments[i];
  const still = useStill(c, i);
  const real = useImg(`moments/${c.id}-${i + 1}`);
  const n = c.moments.length;
  return (
    <article className={`mcard ${m.side}`} key={`${c.id}-${i}`} style={{ '--c': UNIVERSES[c.universe].color } as CSSProperties}>
      <div className={`mstill ${m.side}${real ? '' : ' fallback'}`}>
        {still && <img src={still} alt="" />}
        <div className="mstill-top">
          <span className={`side ${m.side}`}><small>{m.side === 'face' ? 'The face' : 'The mask'}</small>{sideName(c, m)}</span>
          <span className="when">{m.when}</span>
        </div>
        <div className="mstill-bot">
          <span className="mnum">{String(i + 1).padStart(2, '0')}<small>/{String(n).padStart(2, '0')}</small></span>
          <h3>{m.title}</h3>
        </div>
        <div className="mreel" aria-hidden>{c.moments.map((q, j) => <i key={j} className={`${q.side}${j === i ? ' on' : j < i ? ' past' : ''}`} />)}</div>
      </div>

      <div className="mtext">
        <div className="beats">
          <div className="beat"><span>The situation</span><p>{m.setup}</p></div>
          <div className="beat choice"><span>The choice</span><p>{m.choice}</p></div>
        </div>
        <blockquote>{m.q}</blockquote>

        <div className="mread">
          <span className="mhead">How it reads</span>
          <div className="scores">
            {SCORES.map(({ k, name, ask, words }) => {
              const s = step5(m[k]);
              return (
                <div key={k} className={`score s-${k}`} title={`${ask} ${Math.round(m[k])} out of 100`}>
                  <div className="sh"><span>{name}</span><b>{words[s]}</b></div>
                  <div className="pips" aria-hidden>{words.map((_, j) => <i key={j} className={j <= s ? 'on' : ''} />)}</div>
                  <small>{ask}</small>
                </div>
              );
            })}
          </div>
        </div>

        <div className="mread">
          <span className="mhead">The judges</span>
          <div className="judges">
            {JUDGES.map(([k, name, what]) => (
              <div key={k} className={`judge ${tone(m[k])}`}>
                <small>{name}</small>
                <b>{lensVerdict(m[k])}</b>
                <div className="jscale" aria-hidden><i style={{ left: `${((m[k] + 2) / 4) * 100}%` }} /></div>
                <span>{what}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="mnav">
          <button className="btn" onClick={() => go(-1)} disabled={i === 0} aria-label="Previous moment">←</button>
          <button className="btn red" onClick={togglePlay}>{playing ? 'Pause' : 'Play the story'}</button>
          <button className="btn" onClick={() => go(1)} disabled={i === n - 1} aria-label="Next moment">→</button>
          <span className="kbd">or use ← →</span>
        </div>
      </div>
    </article>
  );
}
