import { useState, type CSSProperties } from 'react';
import { CHARACTERS, UNIVERSES, firstName } from '../data/characters';
import { LENS_INFO, lensVerdict, level, lightOf, tierOf, type Point, type Profile } from '../model';
import type { Character, Moment } from '../types';
import { lightness, useTween, type Effect } from '../lib/live';
import { smooth } from './MoralMap';
import { useArt, useImg } from './Portrait';

/** A still for a moment, falling back to the side's portrait. */
function useStill(c: Character, i: number) {
  const side = c.moments[i].side;
  return useImg(`moments/${c.id}-${i + 1}`, `characters/hero/${c.id}-${side}`, `characters/${c.id}`);
}

/** Which self acted, in words, with the name that self goes by. */
export const sideName = (c: Character, m: Moment) => (m.side === 'face' ? c.face : c.mask);

/** One colour per telling, so a version reads the same in its badge, its portrait card and the arc. */
export const VERSION_INK = ['#e8c45a', '#8fb4ff', '#ff8a65', '#6fd6a8', '#c79bff', '#f48fb1', '#5fd4e0', '#d4d4d8'];
export const versionInk = (c: Character, source?: string) => {
  const i = source && c.versions ? c.versions.indexOf(source) : -1;
  return i < 0 ? null : VERSION_INK[i % VERSION_INK.length];
};

/* ───────────────────────── The arc at a glance ───────────────────────── */

const W = 1200, H = 300, PAD_T = 54, PAD_B = 54, GUT = 132, END = 56;
const Y = (light: number) => PAD_T + (1 - light / 100) * (H - PAD_T - PAD_B);

function Node({ c, i, x, y, on, past, live, pick, peek }: {
  c: Character; i: number; x: number; y: number; on: boolean; past: boolean; live: boolean;
  pick: (i: number) => void; peek: (i: number | null) => void;
}) {
  const real = useImg(`moments/${c.id}-${i + 1}`);
  const face = useArt(c.id, 'face');
  const url = real ?? face;
  const r = on ? 40 : 30;
  const m = c.moments[i];
  return (
    <g className={`snode ${m.side}${on ? ' on' : ''}${past ? ' past' : ''}${live ? '' : ' off'}`} transform={`translate(${x},${y})`}
      onClick={() => pick(i)} onMouseEnter={() => peek(i)} onMouseLeave={() => peek(null)} onFocus={() => peek(i)} onBlur={() => peek(null)}
      tabIndex={0} role="button" aria-current={on ? 'step' : undefined}
      aria-label={`Moment ${i + 1}: ${m.title}${live ? '' : ', struck out'}`}
      onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), pick(i))}>
      <g className="snode-in" style={{ animationDelay: `${0.3 + i * 0.07}s` }}>
        {on && <circle r={r + 12} className="pulse" />}
        <circle r={r + 4} className="ring" />
        <clipPath id={`sc-${c.id}-${i}`}><circle r={r} /></clipPath>
        {url ? <image href={url} x={-r * (real ? 1.6 : 1)} y={-r} width={r * (real ? 3.2 : 2)} height={r * 2} preserveAspectRatio="xMidYMid slice" clipPath={`url(#sc-${c.id}-${i})`} className={real ? 'shot' : 'shot stand-in'} />
          : <circle r={r} fill="#17171e" />}
        <g transform={`translate(${r * 0.74},${-r * 0.74})`} className="badge"><circle r="12" /><text y="4.5" textAnchor="middle">{i + 1}</text></g>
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
        <small>{m.source ? `${m.source} · ` : ''}{m.when}</small>
      </div>
    </div>
  );
}

/** The light/dark arc of a character's story, one node per moment. Struck moments stay on the line, hollow. */
export function Trajectory({ c, step, on, pick }: { c: Character; step: number; on: boolean[]; pick: (i: number) => void }) {
  const [hover, setHover] = useState<number | null>(null);
  const n = c.moments.length;
  const span = W - GUT - END;
  const xs = c.moments.map((_, i) => GUT + (n === 1 ? span / 2 : (i / (n - 1)) * span));
  const pts = c.moments.map((m, i) => ({ x: xs[i], y: Y(lightOf(m)) }));
  const livePts = pts.filter((_, i) => on[i]);
  const line = smooth(livePts.length > 1 ? livePts : pts);
  const gid = `tj-${c.id}`;
  return (
    <div className="traj" style={{ '--n': n } as CSSProperties}>
      <div className="traj-stage">
        <svg viewBox={`0 0 ${W} ${H}`} className="traj-svg" role="group" aria-label="How light or dark each moment is, in story order">
          <defs>
            <linearGradient id={`${gid}-bands`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#ece6dc" stopOpacity=".12" /><stop offset=".5" stopColor="#ece6dc" stopOpacity="0" />
              <stop offset=".5" stopColor="#e11d2e" stopOpacity="0" /><stop offset="1" stopColor="#e11d2e" stopOpacity=".18" />
            </linearGradient>
            <linearGradient id={`${gid}-ink`} gradientUnits="userSpaceOnUse" x1="0" y1={PAD_T} x2="0" y2={H - PAD_B}>
              <stop offset="0" stopColor="#ece6dc" /><stop offset=".45" stopColor="#e9cfc6" /><stop offset=".75" stopColor="#f05a66" /><stop offset="1" stopColor="#e11d2e" />
            </linearGradient>
            <filter id={`${gid}-glow`} x="-10%" y="-40%" width="120%" height="180%"><feGaussianBlur stdDeviation="6" /></filter>
            <clipPath id={`${gid}-lit`}><rect className="lit-rect" x="0" y="0" height={H} width={xs[step] + 1} style={{ width: xs[step] + 1 }} /></clipPath>
          </defs>
          <rect width={W} height={H} fill={`url(#${gid}-bands)`} />
          {/* The labels live in their own gutter, so no node can ever cover them. */}
          <rect width={GUT - 36} height={H} className="gutter" />
          <line x1={GUT - 36} x2={W} y1={Y(50)} y2={Y(50)} className="mid" />
          <text x="18" y={PAD_T - 14} className="lbl">LIGHT</text>
          <text x="18" y={Y(50) + 5} className="lbl line-lbl">THE LINE</text>
          <text x="18" y={H - PAD_B + 30} className="lbl dark">DARK</text>
          {xs.map((x, i) => <line key={i} x1={x} x2={x} y1={pts[i].y} y2={H} className={`drop${i === step ? ' on' : ''}`} />)}
          <path d={line} className="tline ghost" stroke={`url(#${gid}-ink)`} />
          <g clipPath={`url(#${gid}-lit)`}>
            <path d={line} className="tglow" stroke={`url(#${gid}-ink)`} filter={`url(#${gid}-glow)`} />
            <path d={line} className="tline lit" stroke={`url(#${gid}-ink)`} />
          </g>
          {pts.map((q, i) => <Node key={i} c={c} i={i} x={q.x} y={q.y} on={i === step} past={i < step} live={on[i]} pick={pick} peek={setHover} />)}
        </svg>
        {hover !== null && hover !== step && <Peek c={c} i={hover} x={pts[hover].x} y={pts[hover].y} />}
      </div>
    </div>
  );
}

/* ───────────────────────── One moment, as a scene ───────────────────────── */

const JUDGES = ['util', 'duty', 'virtue'] as const;
const tone = (v: number) => (v >= 0.35 ? 'pos' : v <= -0.35 ? 'neg' : 'mid');

export function StoryCard({ c, i, on, active, effects, canToggle, toggle, spot, cardRef }: {
  c: Character; i: number; on: boolean; active: boolean; effects: Effect[];
  canToggle: boolean; toggle: () => void; spot: boolean;
  cardRef: (el: HTMLElement | null) => void;
}) {
  const m = c.moments[i];
  const still = useStill(c, i);
  const real = useImg(`moments/${c.id}-${i + 1}`);
  const n = c.moments.length;
  const ink = versionInk(c, m.source);
  return (
    <article ref={cardRef} data-step={i} id={`moment-${i + 1}`}
      className={`sc ${m.side}${on ? '' : ' off'}${active ? ' active' : ''}${spot ? ' spot' : ''}`}
      style={{ '--c': UNIVERSES[c.universe].color, '--v': ink ?? 'var(--c)' } as CSSProperties}
      aria-label={`Moment ${i + 1} of ${n}: ${m.title}`}>
      <span className="sc-node" aria-hidden><b>{i + 1}</b></span>
      <div className={`sc-still${real ? '' : ' fallback'}`}>
        {still && <img src={still} alt="" loading="lazy" />}
        <div className="sc-still-top">
          {m.source ? <span className="sc-version"><i aria-hidden />{m.source}</span> : <span />}
          <span className="sc-when">{m.when}</span>
        </div>
        <div className="sc-still-bot">
          <span className={`side ${m.side}`}><small>{m.side === 'face' ? 'The face' : 'The mask'}</small>{sideName(c, m)}</span>
          <h3>{m.title}</h3>
        </div>
        {!on && <span className="sc-struck" aria-hidden>Struck from the record</span>}
      </div>

      <div className="sc-body">
        <p className="sc-setup">{m.setup}</p>
        <p className="sc-choice"><span>The choice</span>{m.choice}</p>

        <ul className="sc-effects" aria-label="What this choice does to their standing">
          {on ? effects.map((e) => <li key={e.label} className={`fx ${e.tone}`} title={e.why}>{e.label}</li>)
            : <li className="fx cold">Not counted. The verdict is judged without it.</li>}
        </ul>

        <div className="sc-foot">
          <blockquote>{m.q}</blockquote>
          <div className="sc-reads" aria-label="Three readings of this choice">
            {JUDGES.map((k) => (
              <span key={k} className={`rd ${tone(m[k])}`} title={LENS_INFO[k].ask}>
                <i aria-hidden /><small>{LENS_INFO[k].school}</small>{lensVerdict(m[k])}
              </span>
            ))}
          </div>
          <button className={`sc-toggle${on ? '' : ' is-off'}`} onClick={toggle} disabled={on && !canToggle} aria-pressed={!on}
            title={on && !canToggle ? 'At least one moment has to count.' : undefined}>
            <span className="sw" aria-hidden><i /></span>
            {on ? 'What if this never happened?' : 'Put it back in the story'}
          </button>
        </div>
      </div>
    </article>
  );
}

/* ───────────────────────── The live compass ───────────────────────── */

const CW = 400, CH = 300, CL = 30, CR = 388, CT = 14, CB = 268;
const cx = (x: number) => CL + (x / 100) * (CR - CL);
const cy = (y: number) => CB - (y / 100) * (CB - CT);

const QUADS = [
  { name: 'Guardians', x: CL + 8, y: CT + 18, anchor: 'start', ink: '#1a1a20' },
  { name: 'Dirty hands', x: CR - 8, y: CT + 18, anchor: 'end', ink: '#efe9df' },
  { name: 'Drifters', x: CL + 8, y: CB - 10, anchor: 'start', ink: '#1a1a20' },
  { name: 'Predators', x: CR - 8, y: CB - 10, anchor: 'end', ink: '#efe9df' },
] as const;

/** A small moral map: the cast in the background, the path this character has walked, and where they stand now. */
export function LiveCompass({ c, profiles, trail, at, end, moment, side, compact = false }: {
  c: Character;
  profiles: Record<string, Profile>;
  /** Their standing after each counted step so far. */
  trail: Point[];
  /** Where they stand now. */
  at: Point | null;
  /** Where the story as told leaves them. */
  end: Point;
  /** The choice in focus, on its own. */
  moment: Point | null;
  side: 'face' | 'mask';
  compact?: boolean;
}) {
  const face = useArt(c.id, 'face');
  const [tx, ty] = useTween(at ? [at.x, at.y] : [end.x, end.y], 750);
  const others = CHARACTERS.filter((q) => q.id !== c.id && profiles[q.id]);
  const pts = trail.map((p) => ({ x: cx(p.x), y: cy(p.y) }));
  const r = compact ? 22 : 17;
  return (
    <svg className={`lc${compact ? ' compact' : ''}`} viewBox={`0 0 ${CW} ${CH}`} role="img"
      aria-label={at ? `On the moral map, ${level('ruthless', at.x).toLowerCase()} in method and ${level('selfless', at.y).toLowerCase()} in motive.` : 'Moral map'}>
      <defs>
        <linearGradient id="lc-l" x1="0" x2="1"><stop offset="0" stopColor="#efe9df" /><stop offset="1" stopColor="#cdc5b6" /></linearGradient>
        <linearGradient id="lc-d" x1="0" x2="1"><stop offset="0" stopColor="#2a0910" /><stop offset="1" stopColor="#0b0b0f" /></linearGradient>
        <clipPath id={`lc-tok-${c.id}`}><circle r={r} /></clipPath>
      </defs>
      <rect x={CL} y={CT} width={cx(50) - CL} height={CB - CT} fill="url(#lc-l)" rx="6" />
      <rect x={cx(50)} y={CT} width={CR - cx(50)} height={CB - CT} fill="url(#lc-d)" rx="6" />
      <line x1={CL} x2={CR} y1={cy(50)} y2={cy(50)} className="lc-axis" />
      <line x1={cx(50)} x2={cx(50)} y1={CT} y2={CB} className="lc-seam" />
      {!compact && QUADS.map((q) => <text key={q.name} x={q.x} y={q.y} textAnchor={q.anchor} fill={q.ink} className="lc-quad">{q.name}</text>)}
      {!compact && (
        <g className="lc-ax">
          <text x={CL} y={CH - 10}>← Clean hands</text>
          <text x={CR} y={CH - 10} textAnchor="end">Blood on their hands →</text>
          <text x={12} y={cy(50)} transform={`rotate(-90 12 ${cy(50)})`} textAnchor="middle">For themselves · For others</text>
        </g>
      )}
      <g className="lc-cast">
        {others.map((q) => <circle key={q.id} cx={cx(profiles[q.id].pos.x)} cy={cy(profiles[q.id].pos.y)} r={compact ? 4 : 3.2}
          fill={UNIVERSES[q.universe].color} />)}
      </g>
      <g className="lc-end" transform={`translate(${cx(end.x)},${cy(end.y)})`}>
        <circle r={r + 6} />
        {!compact && <text y={r + 20} textAnchor="middle">Story's end</text>}
      </g>
      {pts.length > 1 && <path d={smooth(pts)} className="lc-trail" />}
      {pts.map((p, i) => <circle key={i} cx={p.x} cy={p.y} r={3} className="lc-step" />)}
      {at && moment && (
        <g className={`lc-pull ${side}`}>
          <line x1={cx(tx)} y1={cy(ty)} x2={cx(moment.x)} y2={cy(moment.y)} />
          <rect x={cx(moment.x) - 5} y={cy(moment.y) - 5} width="10" height="10" transform={`rotate(45 ${cx(moment.x)} ${cy(moment.y)})`} />
        </g>
      )}
      {at && (
        <g className={`lc-tok ${side}`} transform={`translate(${cx(tx)},${cy(ty)})`}>
          <circle r={r + 3} className="lc-tok-ring" />
          {face ? <image href={face} x={-r} y={-r} width={r * 2} height={r * 2} preserveAspectRatio="xMidYMid slice" clipPath={`url(#lc-tok-${c.id})`} />
            : <circle r={r} fill="#17171e" />}
        </g>
      )}
    </svg>
  );
}

/** The plain-words readout beside the compass: where they stand after this step. */
export function Standing({ c, now, before, i, count, counted, effects, final, canon, edited }: {
  c: Character;
  now: Profile | null;
  before: Profile | null;
  i: number;
  count: number;
  counted: number;
  effects: Effect[];
  final: Profile | null;
  canon: Profile;
  edited: boolean;
}) {
  const m = c.moments[i];
  const lightNow = now ? lightness(now.pos) : 50;
  const [g] = useTween([lightNow], 700);
  const prev = before ? lightness(before.pos) : null;
  return (
    <div className="st">
      <div className="st-head">
        <span>After choice {i + 1} of {count}</span>
        {m.source && <em>{m.source}</em>}
      </div>
      {now ? (
        <>
          <div className="st-words">
            <div><small>Methods</small><b>{level('ruthless', now.pos.x)}</b><i className={`t-${tierOf(now.pos.x)}`}>{tierOf(now.pos.x)}</i></div>
            <div><small>Motive</small><b>{level('selfless', now.pos.y)}</b><i className={`t-${tierOf(now.pos.y)}`}>{tierOf(now.pos.y)}</i></div>
          </div>
          <div className="st-gauge" aria-label={`Standing: ${Math.round(lightNow)} out of 100, from dark to light`}>
            <div className="st-bar">
              {prev !== null && <span className="st-prev" style={{ left: `${prev}%` }} />}
              <span className="st-now" style={{ left: `${g}%` }} />
            </div>
            <div className="st-ends"><span>Dark</span><span>Light</span></div>
          </div>
          <p className="st-arch"><small>If the story ended here</small><b key={now.archetype.name}>{now.archetype.name}</b><span>{now.archetype.line}</span></p>
          {effects.length > 0 && (
            <ul className="st-fx">{effects.map((e) => <li key={e.label} className={`fx ${e.tone}`}>{e.label}</li>)}</ul>
          )}
        </>
      ) : <p className="st-empty">Nothing counted yet. Switch a moment back on to put {firstName(c)} on the map.</p>}
      {final && (
        <p className="st-final">
          <small>{edited ? 'Final verdict, rewritten' : 'Where the story ends'}</small>
          <b>{final.archetype.name}</b>
          {edited && final.archetype.name !== canon.archetype.name && <s>{canon.archetype.name}</s>}
          <span>{counted} of {count} moments counted</span>
        </p>
      )}
    </div>
  );
}
