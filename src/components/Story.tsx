import type { CSSProperties } from 'react';
import { UNIVERSES } from '../data/characters';
import { lensVerdict, lightOf } from '../model';
import type { Character, Moment } from '../types';
import { smooth } from './MoralMap';
import { useArt, useImg } from './Portrait';

const W = 1200, H = 300, PAD_T = 46, PAD_B = 46;
const Y = (light: number) => PAD_T + (1 - light / 100) * (H - PAD_T - PAD_B);

/** A still for a moment, falling back to the side's portrait. */
function useStill(c: Character, i: number) {
  const side = c.moments[i].side;
  return useImg(`moments/${c.id}-${i + 1}`, `characters/hero/${c.id}-${side}`, `characters/${c.id}`);
}

function Node({ c, i, x, y, on, pick }: { c: Character; i: number; x: number; y: number; on: boolean; pick: (i: number) => void }) {
  const real = useImg(`moments/${c.id}-${i + 1}`);
  const face = useArt(c.id, 'face');
  const url = real ?? face;
  const r = on ? 40 : 31;
  const m = c.moments[i];
  return (
    <g className={`snode ${m.side}${on ? ' on' : ''}`} transform={`translate(${x},${y})`} onClick={() => pick(i)} tabIndex={0} role="button"
      aria-label={`Moment ${i + 1}: ${m.title}`} onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), pick(i))}>
      <circle r={r + 4} className="ring" />
      <clipPath id={`sc-${c.id}-${i}`}><circle r={r} /></clipPath>
      {url ? <image href={url} x={-r * (real ? 1.6 : 1)} y={-r} width={r * (real ? 3.2 : 2)} height={r * 2} preserveAspectRatio="xMidYMid slice" clipPath={`url(#sc-${c.id}-${i})`} className={real ? '' : 'stand-in'} />
        : <circle r={r} fill="#17171e" />}
      <g transform={`translate(${r * 0.72},${-r * 0.72})`} className="badge"><circle r="12" /><text y="4.5" textAnchor="middle">{i + 1}</text></g>
    </g>
  );
}

/** The light/dark trajectory of a character's story, one node per moment. */
export function Trajectory({ c, step, pick }: { c: Character; step: number; pick: (i: number) => void }) {
  const n = c.moments.length;
  const xs = c.moments.map((_, i) => ((i + 0.5) / n) * W);
  const pts = c.moments.map((m, i) => ({ x: xs[i], y: Y(lightOf(m)) }));
  const area = `${smooth(pts)} L${xs[n - 1]},${H} L${xs[0]},${H} Z`;
  return (
    <div className="traj" style={{ '--n': n } as CSSProperties}>
      <svg viewBox={`0 0 ${W} ${H}`} className="traj-svg" role="group" aria-label="How light or dark each moment is, in story order">
        <defs>
          <linearGradient id="lightdark" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#ece6dc" stopOpacity=".18" /><stop offset=".5" stopColor="#ece6dc" stopOpacity="0" />
            <stop offset=".5" stopColor="#e11d2e" stopOpacity="0" /><stop offset="1" stopColor="#e11d2e" stopOpacity=".22" />
          </linearGradient>
          <linearGradient id="trajFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#ece6dc" stopOpacity=".16" /><stop offset="1" stopColor="#ece6dc" stopOpacity="0" />
          </linearGradient>
        </defs>
        <rect width={W} height={H} fill="url(#lightdark)" />
        <line x1="0" x2={W} y1={Y(50)} y2={Y(50)} className="mid" />
        <text x="10" y="22" className="lbl">LIGHT</text>
        <text x="10" y={H - 10} className="lbl dark">DARK</text>
        {xs.map((x, i) => <line key={i} x1={x} x2={x} y1={pts[i].y} y2={H} className={`drop${i === step ? ' on' : ''}`} />)}
        <path d={area} fill="url(#trajFill)" />
        <path d={smooth(pts)} className="tline" />
        {pts.map((q, i) => <Node key={i} c={c} i={i} x={q.x} y={q.y} on={i === step} pick={pick} />)}
      </svg>
      <ol className="traj-labels">
        {c.moments.map((m, i) => (
          <li key={i}>
            <button className={`${i === step ? 'on' : ''} ${m.side}`} onClick={() => pick(i)}>
              <b>{m.title}</b><small>{m.when}</small>
            </button>
          </li>
        ))}
      </ol>
    </div>
  );
}

const SCORES = [
  ['means', 'How dirty', 'Clean', 'Bloody'],
  ['ends', 'Who it served', 'Self', 'Others'],
  ['pressure', 'How cornered', 'Free', 'No choice'],
  ['cost', 'What it cost them', 'Nothing', 'Everything'],
] as const;

const JUDGES = [['util', 'Utilitarian', 'Outcomes'], ['duty', 'Kantian', 'Rules & rights'], ['virtue', 'Virtue ethicist', 'Character']] as const;

const tone = (v: number) => (v > 0 ? 'pos' : v < 0 ? 'neg' : 'mid');

export function MomentCard({ c, i, go, playing, togglePlay }: {
  c: Character; i: number; go: (d: number) => void; playing: boolean; togglePlay: () => void;
}) {
  const m: Moment = c.moments[i];
  const still = useStill(c, i);
  const real = useImg(`moments/${c.id}-${i + 1}`);
  const n = c.moments.length;
  return (
    <article className="mcard" key={`${c.id}-${i}`} style={{ '--c': UNIVERSES[c.universe].color } as CSSProperties}>
      <div className={`mstill ${m.side}${real ? '' : ' fallback'}`}>
        {still && <img src={still} alt="" />}
        <div className="mstill-top">
          <span className={`side ${m.side}`}>{m.side === 'face' ? c.face : c.mask}</span>
          <span className="when">{m.when}</span>
        </div>
        <div className="mstill-bot">
          <span className="mnum">{String(i + 1).padStart(2, '0')}<small>/{String(n).padStart(2, '0')}</small></span>
          <h3>{m.title}</h3>
        </div>
      </div>

      <div className="mtext">
        <div className="beat"><span>The situation</span><p>{m.setup}</p></div>
        <div className="beat choice"><span>The choice</span><p>{m.choice}</p></div>
        <blockquote>{m.q}</blockquote>

        <div className="scores">
          {SCORES.map(([k, label, lo, hi]) => (
            <div key={k} className="score">
              <div className="sh"><span>{label}</span><b>{m[k]}</b></div>
              <i className={k === 'means' ? 'red' : ''}><i style={{ width: `${m[k]}%` }} /></i>
              <div className="ends"><small>{lo}</small><small>{hi}</small></div>
            </div>
          ))}
        </div>

        <div className="judges">
          {JUDGES.map(([k, name, what]) => (
            <div key={k} className={`judge ${tone(m[k])}`}>
              <small>{name} · {what}</small>
              <b>{lensVerdict(m[k])}</b>
            </div>
          ))}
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
