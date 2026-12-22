import { useMemo, useRef, useState, type CSSProperties } from 'react';
import { BY_ID, CHARACTERS, UNIVERSES } from '../data/characters';
import type { Point, Profile } from '../model';
import { Emblem } from './Emblems';
import { SPOTLIGHT } from './HomeParts';
import { faceFrame, initials, useArt } from './Portrait';

type Box = { L: number; R: number; T: number; B: number };
type Rect = { x0: number; x1: number; y0: number; y1: number };
const hit = (a: Rect, b: Rect) => a.x0 < b.x1 && b.x0 < a.x1 && a.y0 < b.y1 && b.y0 < a.y1;

/** Spotlight characters: the headline cases, drawn larger with a ring. */
const SPOT = new Set(SPOTLIGHT);
const isSpot = (id: string) => SPOT.has(id);

/** Push overlapping tokens apart so every face stays visible. Each token keeps its own radius. */
function relax(points: { id: string; x: number; y: number; r: number }[], gap: number, box: Box) {
  const p = points.map((q) => ({ ...q, tx: q.x, ty: q.y }));
  const mx = (box.L + box.R) / 2, my = (box.T + box.B) / 2;
  for (let it = 0; it < 160; it++) {
    for (let i = 0; i < p.length; i++)
      for (let j = i + 1; j < p.length; j++) {
        const a = p[i], b = p[j];
        let dx = b.tx - a.tx, dy = b.ty - a.ty;
        let d = Math.hypot(dx, dy);
        if (d < 0.01) { dx = 1; dy = 0.5; d = 1.1; }
        const min = a.r + b.r + gap;
        if (d < min) {
          const push = (min - d) / 2;
          a.tx -= (dx / d) * push; a.ty -= (dy / d) * push;
          b.tx += (dx / d) * push; b.ty += (dy / d) * push;
        }
      }
    p.forEach((q) => {
      // Let crowded portraits finish separating without pulling them back together.
      if (it < 110) {
        q.tx += (q.x - q.tx) * 0.04;
        q.ty += (q.y - q.ty) * 0.04;
      }
      // Collision avoidance must never change which quadrant a portrait occupies.
      q.tx = q.x < mx ? Math.min(mx - 1, q.tx) : Math.max(mx + 1, q.tx);
      q.ty = q.y > my ? Math.max(my + 1, q.ty) : Math.min(my - 1, q.ty);
      q.tx = Math.max(box.L + q.r, Math.min(box.R - q.r, q.tx));
      q.ty = Math.max(box.T + q.r, Math.min(box.B - q.r, q.ty));
    });
  }
  return Object.fromEntries(p.map((q) => [q.id, { x: q.tx, y: q.ty }]));
}

/** Smooth path through points (Catmull-Rom as cubic Béziers). */
export function smooth(pts: Point[]) {
  if (pts.length < 2) return '';
  let d = `M${pts[0].x},${pts[0].y}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] || pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2] || p2;
    d += ` C${p1.x + (p2.x - p0.x) / 6},${p1.y + (p2.y - p0.y) / 6} ${p2.x - (p3.x - p1.x) / 6},${p2.y - (p3.y - p1.y) / 6} ${p2.x},${p2.y}`;
  }
  return d;
}

/** The four corners of the map, named for who lives there. `top` = acts for others, `right` = dirty hands. */
const QUADS = [
  { name: 'Guardians', line: 'Clean hands, fighting for others', right: false, top: true, empty: ['Nobody here in this view.'] },
  { name: 'Dirty hands', line: 'Harmful methods, for others', right: true, top: true, empty: ['Nobody here in this view.'] },
  { name: 'Drifters', line: 'Clean hands, out for themselves', right: false, top: false, empty: ['Nobody here yet.', 'Almost everyone fights for someone.'] },
  { name: 'Predators', line: 'Dirty hands, mostly for themselves', right: true, top: false, empty: ['Nobody here in this view.'] },
];

/**
 * Puts each quadrant's title in whichever corner of that quadrant the fewest faces cover,
 * preferring the outer corner, so a crowd never sits on its own name.
 */
function placeQuads(at: Record<string, Point>, radius: Record<string, number>, g: { L: number; R: number; T: number; B: number; midX: number; midY: number; title: number; line: number }) {
  return QUADS.map((q) => {
    const qx0 = q.right ? g.midX : g.L, qx1 = q.right ? g.R : g.midX;
    const qy0 = q.top ? g.T : g.midY, qy1 = q.top ? g.midY : g.B;
    const w = Math.max(q.name.length * g.title * 0.5, q.line.length * g.line * 0.52) + 8;
    const h = g.title + g.line * 1.9;
    const outerX = q.right ? 'end' : 'start', innerX = q.right ? 'start' : 'end';
    const outerY = q.top ? 'top' : 'bottom', innerY = q.top ? 'bottom' : 'top';
    const cands = [
      { ax: outerX, ay: outerY, pen: 0 }, { ax: innerX, ay: outerY, pen: 0.6 },
      { ax: outerX, ay: innerY, pen: 0.7 }, { ax: innerX, ay: innerY, pen: 0.9 },
    ].map((c) => {
      const pad = 14;
      const x0 = c.ax === 'start' ? qx0 + pad : qx1 - pad - w;
      const y0 = c.ay === 'top' ? qy0 + pad : qy1 - pad - h;
      const rect = { x0, x1: x0 + w, y0, y1: y0 + h };
      const cover = Object.entries(at).reduce((n, [id, p]) => {
        const r = radius[id] + 6;
        return n + (hit(rect, { x0: p.x - r, x1: p.x + r, y0: p.y - r, y1: p.y + r }) ? 1 : 0);
      }, 0);
      return { ...c, rect, score: cover + c.pen };
    });
    const best = cands.reduce((m, c) => (c.score < m.score ? c : m));
    const anchor: 'start' | 'end' = best.ax === 'start' ? 'start' : 'end';
    const x = anchor === 'start' ? best.rect.x0 : best.rect.x1;
    return { ...q, x, anchor, ty: best.rect.y0 + g.title * 0.9, ly: best.rect.y0 + g.title * 0.9 + g.line * 1.6, cx: (qx0 + qx1) / 2, cy: (qy0 + qy1) / 2 };
  });
}

/**
 * Picks a spot for each name (under the face, over it, or one row further out) so no two names
 * overlap and no name sits on another face. Spotlight names are placed first; in a crowd, a name
 * with no clean spot is left off the map (hover or focus still shows it in the card).
 */
function placeLabels(ids: string[], at: Record<string, Point>, radius: Record<string, number>, font: number) {
  const faces: Rect[] = ids.map((id) => ({ x0: at[id].x - radius[id] - 3, x1: at[id].x + radius[id] + 3, y0: at[id].y - radius[id] - 3, y1: at[id].y + radius[id] + 3 }));
  const placed: Rect[] = [];
  const out: Record<string, number | null> = {};
  const order = [...ids].sort((a, b) => Number(isSpot(b)) - Number(isSpot(a)) || at[b].y - at[a].y);
  for (const id of order) {
    const { x, y } = at[id], r = radius[id];
    const half = BY_ID[id].face.length * font * 0.335 + 7;
    const tries = [y + r + font * 1.25, y - r - font * 0.6, y + r + font * 2.5, y - r - font * 1.85];
    const box = (base: number): Rect => ({ x0: x - half, x1: x + half, y0: base - font * 1.05, y1: base + font * 0.38 });
    const ok = (b: Rect) => !placed.some((q) => hit(q, b)) && !faces.some((f) => hit(f, b));
    const best: number | null = tries.find((t) => ok(box(t))) ?? null;
    if (best !== null) placed.push(box(best));
    out[id] = best;
  }
  return out;
}

function Token({ id, x, y, r, state, spot, beacon = false, onPick }: {
  id: string; x: number; y: number; r: number; state: 'focus' | 'dim' | 'norm' | 'hot';
  spot: boolean; beacon?: boolean; onPick: (id: string) => void;
}) {
  const c = BY_ID[id];
  const url = useArt(id, 'face');
  const col = UNIVERSES[c.universe].color;
  const clip = `clip-${id}-${r}`;
  return (
    <g
      className={`token ${state}${spot ? ' spot' : ''}${beacon ? ' beacon' : ''}`}
      style={{ transform: `translate(${x}px, ${y}px)` }}
      onClick={(e) => { e.stopPropagation(); onPick(id); }}
      data-id={id}
      onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), onPick(id))}
      tabIndex={0}
      role="link"
      aria-label={`${c.face}, ${c.mask}${spot ? ', spotlight' : ''}`}
    >
      <g className="tk" style={{ '--c': col } as CSSProperties}>
        {/* Spotlight: a thin outer ring that marks the headline cases. */}
        {spot && <circle r={r + 8} className="spot-ring" />}
        {/* Hover glow: a soft wide ring and a crisp ring in the universe colour. */}
        <circle r={r + 9} className="ring glow" />
        <circle r={r + 9} className="ring" />
        {(state === 'focus' || beacon) && <circle r={r + 12} className="halo" />}
        <circle r={r + 3} fill={col} />
        <clipPath id={clip}><circle r={r} /></clipPath>
        {url ? (
          <image href={url} {...faceFrame(id, r)} clipPath={`url(#${clip})`} />
        ) : (
          <>
            <circle r={r} fill="#15151b" />
            <text className="mono" y={r * 0.3} fontSize={r * 0.82} textAnchor="middle">{initials(c.face)}</text>
          </>
        )}
        <circle r={r} className="rim" />
      </g>
    </g>
  );
}

/** The translucent card that answers "who is this?" while a face is hovered, focused or tapped. */
function HoverCard({ id, p, at, W, H, compact, touch, onOpen }: {
  id: string; p: Plot; at: Point; W: number; H: number; compact: boolean; touch: boolean; onOpen: () => void;
}) {
  const c = BY_ID[id];
  const u = UNIVERSES[c.universe];
  const left = (at.x / W) * 100, top = (at.y / H) * 100;
  const flip = left > 50;
  // Align the same fraction of the card and map so longer bios stay inside the edges.
  const style = compact
    ? ({ '--c': u.color, [at.y / H > 0.5 ? 'top' : 'bottom']: '8px' } as CSSProperties)
    : ({ '--c': u.color, top: `${top}%`, transform: `translateY(-${top}%)`, [flip ? 'right' : 'left']: `calc(${flip ? 100 - left : left}% + 4%)` } as CSSProperties);
  return (
    <div className={`hcard${compact ? ' sheet' : ''}${touch ? ' touch' : ''}`} style={style} role="status" aria-live="polite">
      <span className="mc-uni"><Emblem u={c.universe} size={13} /> {u.name} <i>{u.kind}</i></span>
      <b className="mc-name">{c.face}</b>
      <span className="mc-mask"><i>Mask</i> {c.mask}</span>
      <p>{c.intro}</p>
      <span className="mc-tags">
        <em className="mc-arch">{p.archetype?.name}</em>
        {isSpot(id) && <em className="mc-spot">Spotlight</em>}
      </span>
      <span className="mc-key">
        Harm {Math.round(p.pos.x)} · For others {Math.round(p.pos.y)}
      </span>
      {touch && <button className="mc-open" onClick={onOpen}>Open {c.face}’s file →</button>}
    </div>
  );
}

type Plot = Pick<Profile, 'id' | 'pos' | 'arc'> & { provisional?: boolean; archetype?: Profile['archetype'] };
export function MoralMap({ profiles, visible, focus, step = null, onPick, onHover, solo = false, explore = false, compact = false, beacon = null, edition = false }: {
  profiles: Record<string, Plot>;
  edition?: boolean;
  visible: Set<string>;
  /** Highlighted character in the profile inset. */
  focus: string | null;
  step?: number | null;
  onPick: (id: string) => void;
  onHover?: (id: string) => void;
  /** Small inset on a character page. */
  solo?: boolean;
  /** Home map: hovering (or tapping) a face shows a summary card. */
  explore?: boolean;
  /** Phone layout: a taller map that fits the screen width, names shown on tap. */
  compact?: boolean;
  /** A face to call attention to from outside the map, e.g. the featured character. */
  beacon?: string | null;
}) {
  const W = solo ? 1000 : compact ? 1000 : 1600, H = solo ? 720 : compact ? 1180 : 900;
  const L = solo ? 56 : compact ? (edition ? 72 : 46) : 90, R = W - (solo ? 36 : compact ? (edition ? 54 : 22) : 70), T = solo ? 40 : compact ? (edition ? 54 : 30) : 60, B = H - (solo ? 56 : compact ? 70 : 80);
  const X = (x: number) => L + (x / 100) * (R - L);
  const Y = (y: number) => B - (y / 100) * (B - T);
  const ids = useMemo(() => CHARACTERS.filter((c) => visible.has(c.id)).map((c) => c.id), [visible]);
  const crowd = ids.length > 30;
  const base = solo ? 17 : compact ? 27 : crowd ? 27 : 31;
  const radius = useMemo(
    () => Object.fromEntries(CHARACTERS.map((c) => [c.id, !solo && isSpot(c.id) ? Math.round(base * 1.3) : base])),
    [base, solo],
  );
  const font = compact ? 26 : crowd ? 15 : 16;

  const layout = useMemo(
    () => relax(ids.map((id) => ({ id, x: X(profiles[id].pos.x), y: Y(profiles[id].pos.y), r: radius[id] })), solo ? 4 : compact ? 6 : 9, { L, R, T, B }),
    // geometry depends only on mode
    [profiles, ids, solo, compact, radius], // eslint-disable-line react-hooks/exhaustive-deps
  );

  const [hot, setHot] = useState<string | null>(null);
  const [touch, setTouch] = useState(false);
  const pressing = useRef(false);
  const live = explore && hot && visible.has(hot) && !focus ? hot : null;
  const pick = (id: string) => {
    if (explore && touch && live !== id) { setHot(id); onHover?.(id); return; }
    onPick(id);
  };

  const p = focus ? profiles[focus] : null;
  const midX = X(50), midY = Y(50);
  const moment = step === null ? null : p?.arc[step];
  const at = p && (moment ? { x: X(moment.x), y: Y(moment.y) } : layout[p.id]);

  const quads = useMemo(() => solo ? null : placeQuads(layout, radius, {
    L, R, T, B, midX, midY, title: compact ? 46 : 58, line: compact ? 22 : 17,
  }), [layout, radius, solo, compact]); // eslint-disable-line react-hooks/exhaustive-deps
  const filled = useMemo(() => QUADS.map((q) => ids.some((id) => {
    const { x, y } = profiles[id].pos;
    return (x >= 50) === q.right && (y >= 50) === q.top;
  })), [ids, profiles]);

  // The interactive map identifies each portrait in its hover, focus or tap card.
  const labels = useMemo(
    () => (edition || explore || solo || focus || compact ? null : placeLabels(ids, layout, radius, font)),
    [ids, layout, radius, font, explore, solo, focus, compact, edition],
  );

  const order = live ? [...ids.filter((id) => id !== live && id !== focus), live] : ids.filter((id) => id !== focus);

  return (
    <>
      <svg className={`map${solo ? ' solo' : ''}${compact ? ' compact' : ''}${focus ? ' focused' : ''}${live ? ' hot' : ''}`} viewBox={`0 0 ${W} ${H}`} role="group"
        aria-label="Moral map. Harm increases to the right. Concern for others increases upwards."
        onPointerDown={(e) => { setTouch(e.pointerType === 'touch'); pressing.current = true; }}
        onPointerUp={() => { pressing.current = false; }}
        onPointerCancel={() => { pressing.current = false; }}
        onPointerOver={(e) => {
          if (e.pointerType === 'touch') return;
          const id = (e.target as Element).closest('[data-id]')?.getAttribute('data-id') ?? null;
          if (id) onHover?.(id);
          if (explore) setHot(id);
        }}
        onPointerLeave={(e) => { if (!touch && e.pointerType !== 'touch') setHot(null); }}
        onFocus={(e) => {
          const id = (e.target as Element).closest('[data-id]')?.getAttribute('data-id');
          // A press focuses the face too; the click decides what a press does.
          if (id && !pressing.current) { onHover?.(id); if (explore) setHot(id); }
        }}
        onBlur={() => explore && !touch && setHot(null)}
        onClick={() => explore && setHot(null)}>
        <defs>
          <radialGradient id="glowL" cx="30%" cy="25%" r="75%"><stop offset="0" stopColor="#fbf8f2" /><stop offset="1" stopColor="#cfc7b8" /></radialGradient>
          <radialGradient id="glowD" cx="75%" cy="75%" r="80%"><stop offset="0" stopColor="#30090f" /><stop offset="1" stopColor="#09090c" /></radialGradient>
          <marker id="axD" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1L9,5L0,9L2.5,5z" fill="#3d3c44" /></marker>
          <marker id="axL" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1L9,5L0,9L2.5,5z" fill="#b4b3b9" /></marker>
          <radialGradient id="seamGlow" cx="50%" cy="50%" r="50%"><stop offset="0" stopColor="#e11d2e" stopOpacity=".22" /><stop offset="1" stopColor="#e11d2e" stopOpacity="0" /></radialGradient>
          <linearGradient id="vignette" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#000" stopOpacity=".10" /><stop offset=".18" stopColor="#000" stopOpacity="0" /><stop offset=".82" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#000" stopOpacity=".14" /></linearGradient>
        </defs>

        <rect width={midX} height={H} fill="url(#glowL)" />
        <rect x={midX} width={W - midX} height={H} fill="url(#glowD)" />
        <rect width={W} height={H} fill="url(#vignette)" />
        <ellipse cx={midX} cy={H / 2} rx={solo ? 90 : 150} ry={H * 0.62} fill="url(#seamGlow)" />
        {[25, 75].map((v) => (
          <g key={v} className="grid"><line x1={X(v)} x2={X(v)} y1={T} y2={B} /><line x1={L} x2={R} y1={Y(v)} y2={Y(v)} /></g>
        ))}
        <line x1={L} x2={R} y1={midY} y2={midY} className="axis" />
        <line x1={midX} x2={midX} y1="0" y2={H} className="seam" />

        <g className="quad">
          {solo
            ? QUADS.map((q) => {
                const ink = q.right ? '#f2efe8' : '#141418';
                return <text key={q.name} x={q.right ? R - 4 : L + 4} y={q.top ? T + 34 : B - 10} textAnchor={q.right ? 'end' : 'start'} fill={ink}>{q.name}</text>;
              })
            : quads!.map((q, i) => {
                const ink = q.right ? '#f2efe8' : '#141418';
                return (
                  <g key={q.name}>
                    <text x={q.x} y={q.ty} textAnchor={q.anchor} fill={ink}>{q.name}</text>
                    <text className="qline" x={q.x} y={q.ly} textAnchor={q.anchor} fill={ink}>{q.line}</text>
                    {!filled[i] && (
                      <text className="qempty" x={q.cx} y={q.cy} textAnchor="middle" fill={ink}>
                        {q.empty.map((s, k) => <tspan key={k} x={q.cx} dy={k ? '1.5em' : 0}>{s}</tspan>)}
                      </text>
                    )}
                  </g>
                );
              })}
        </g>
        {(() => {
          // Axis names sit beside the seam, with an arrow pointing the way each one grows.
          const len = solo ? 150 : compact ? 150 : 250, ax = solo ? 22 : compact && !edition ? 20 : 34, ay = H - (solo ? 30 : compact ? 42 : 44), gap = 18;
          return (
            <g className="ax">
              <text x={midX - gap} y={ay} textAnchor="end" fill="#3d3c44">Less harm</text>
              <line x1={midX - gap} x2={midX - gap - len} y1={ay + 16} y2={ay + 16} stroke="#3d3c44" markerEnd="url(#axD)" />
              <text x={midX + gap} y={ay} fill="#b4b3b9">More harm</text>
              <line x1={midX + gap} x2={midX + gap + len + (compact ? 0 : 40)} y1={ay + 16} y2={ay + 16} stroke="#b4b3b9" markerEnd="url(#axL)" />
              <text x={ax} y={midY - gap} fill="#3d3c44" transform={`rotate(-90 ${ax} ${midY - gap})`}>For others</text>
              <line x1={ax + 16} x2={ax + 16} y1={midY - gap} y2={midY - gap - len} stroke="#3d3c44" markerEnd="url(#axD)" />
              <text x={ax} y={midY + gap} fill="#3d3c44" transform={`rotate(-90 ${ax} ${midY + gap})`} textAnchor="end">For themselves</text>
              <line x1={ax + 16} x2={ax + 16} y1={midY + gap} y2={midY + gap + len} stroke="#3d3c44" markerEnd="url(#axD)" />
            </g>
          );
        })()}

        {edition && !focus && ids.map(id => profiles[id].provisional && (
          <circle key={id} cx={layout[id].x} cy={layout[id].y} r={radius[id] + 8}
            fill="none" stroke={layout[id].x < midX ? '#141418' : '#ece6dc'} strokeWidth="3" strokeDasharray="7 6" />
        ))}
        {edition && p && step !== null && <g pointerEvents="none" fill="#e11d2e">
          {p.arc.slice(0, step).map((v, i) => (
            <g key={i} opacity={Math.max(.18, .68 ** (step - i - 1))}>
              <line x1={X(v.x)} y1={Y(v.y)} x2={X(p.arc[i + 1].x)} y2={Y(p.arc[i + 1].y)}
                stroke="#e11d2e" strokeWidth={i === step - 1 ? 6 : 4} />
              <circle cx={X(v.x)} cy={Y(v.y)} r="8" />
            </g>
          ))}
        </g>}
        {order.map((id) => (
          <Token key={id} id={id} x={layout[id].x} y={layout[id].y} r={radius[id]} spot={!edition && !solo && isSpot(id)} beacon={!live && beacon === id}
            state={focus ? 'dim' : live === id ? 'hot' : live ? 'dim' : 'norm'} onPick={pick} />
        ))}

        {/* Names in a second pass, so a neighbouring face never covers one. */}
        {labels && (
          <g className="labels" aria-hidden>
            {ids.map((id) => labels[id] !== null && (
              <text key={id} className={`tname${isSpot(id) ? ' spot' : ''}${live && live !== id ? ' dim' : ''}`} x={layout[id].x} y={labels[id]!} textAnchor="middle" fontSize={isSpot(id) ? font + 1 : font}>{BY_ID[id].face}</text>
            ))}
          </g>
        )}

        {p && at && <Token key={`f-${p.id}`} id={p.id} x={at.x} y={at.y} r={solo ? 26 : 40} spot={false} state="focus" onPick={onPick} />}
      </svg>
      {live && <HoverCard id={live} p={profiles[live]} at={layout[live]} W={W} H={H} compact={compact} touch={touch} onOpen={() => onPick(live)} />}
    </>
  );
}
