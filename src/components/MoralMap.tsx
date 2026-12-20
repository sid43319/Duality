import { useMemo, type CSSProperties } from 'react';
import { CHARACTERS, UNIVERSES } from '../data/characters';
import type { Point, Profile } from '../model';
import { initials, useArt } from './Portrait';
import { ArcTags, ArcTrail, arcLayout } from './Arc';

/** Push overlapping tokens apart so every face stays visible. */
function relax(points: { id: string; x: number; y: number }[], min: number, box: { L: number; R: number; T: number; B: number }, r: number) {
  const p = points.map((q) => ({ ...q, tx: q.x, ty: q.y }));
  for (let it = 0; it < 140; it++) {
    for (let i = 0; i < p.length; i++)
      for (let j = i + 1; j < p.length; j++) {
        const a = p[i], b = p[j];
        let dx = b.tx - a.tx, dy = b.ty - a.ty;
        let d = Math.hypot(dx, dy);
        if (d < 0.01) { dx = 1; dy = 0.5; d = 1.1; }
        if (d < min) {
          const push = (min - d) / 2;
          a.tx -= (dx / d) * push; a.ty -= (dy / d) * push;
          b.tx += (dx / d) * push; b.ty += (dy / d) * push;
        }
      }
    p.forEach((q) => {
      q.tx += (q.x - q.tx) * 0.04; q.ty += (q.y - q.ty) * 0.04;
      q.tx = Math.max(box.L + r, Math.min(box.R - r, q.tx));
      q.ty = Math.max(box.T + r, Math.min(box.B - r, q.ty));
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

/** The four corners of the map, named for who lives there. */
const QUADS = [
  { name: 'Guardians', line: 'Clean hands, fighting for others', x: 25, y: 75 },
  { name: 'Justified sinners', line: 'Dirty hands, for a real cause', x: 75, y: 75 },
  { name: 'Drifters', line: 'Clean hands, out for themselves', x: 25, y: 25 },
  { name: 'Predators', line: 'Dirty hands, only for themselves', x: 75, y: 25 },
];

const BY_NAME =Object.fromEntries(CHARACTERS.map((c) => [c.id, c.face]));

/**
 * Picks a spot for each name (under the face, over it, or one row further out)
 * so no two names overlap and no name sits on another face. Widths are estimated from the text.
 */
function placeLabels(ids: string[], at: Record<string, { x: number; y: number }>, r: number) {
  type Box = { x0: number; x1: number; y0: number; y1: number };
  const hit = (a: Box, b: Box) => a.x0 < b.x1 && b.x0 < a.x1 && a.y0 < b.y1 && b.y0 < a.y1;
  const faces: Box[] = ids.map((id) => ({ x0: at[id].x - r - 3, x1: at[id].x + r + 3, y0: at[id].y - r - 3, y1: at[id].y + r + 3 }));
  const placed: Box[] = [];
  const out: Record<string, number> = {};
  // Lowest faces first, so crowded clusters settle from the bottom up.
  for (const id of [...ids].sort((a, b) => at[b].y - at[a].y)) {
    const { x, y } = at[id];
    const half = BY_NAME[id].length * 4.6 + 4;
    const tries = [y + r + 20, y - r - 10, y + r + 40, y - r - 30, y + r + 60];
    const box = (base: number): Box => ({ x0: x - half, x1: x + half, y0: base - 15, y1: base + 4 });
    const ok = (b: Box) => !placed.some((q) => hit(q, b)) && !faces.some((f) => hit(f, b));
    const best = tries.find((t) => ok(box(t))) ?? tries.reduce((m, t) => (placed.filter((q) => hit(q, box(t))).length < placed.filter((q) => hit(q, box(m))).length ? t : m));
    placed.push(box(best));
    out[id] = best;
  }
  return out;
}

function Token({ id, x, y, r, state, label, onPick, onHover }: {
  id: string; x: number; y: number; r: number; state: 'focus' | 'dim' | 'norm'; label: boolean;
  onPick: (id: string) => void; onHover?: (id: string | null) => void;
}) {
  const c = CHARACTERS.find((q) => q.id === id)!;
  const url = useArt(id, 'face');
  const col = UNIVERSES[c.universe].color;
  const clip = `clip-${id}-${r}`;
  return (
    <g
      className={`token ${state}`}
      style={{ transform: `translate(${x}px, ${y}px)` }}
      onClick={() => onPick(id)}
      data-id={id}
      onFocus={() => onHover?.(id)}
      onBlur={() => onHover?.(null)}
      onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), onPick(id))}
      tabIndex={0}
      role="link"
      aria-label={`${c.face}, ${c.mask}`}
    >
      <g className="tk" style={{ '--c': col } as CSSProperties}>
        {/* Hover glow: a soft wide ring and a crisp ring in the universe colour. */}
        <circle r={r + 9} className="ring glow" />
        <circle r={r + 9} className="ring" />
        {state === 'focus' && <circle r={r + 12} className="halo" />}
        <circle r={r + 3} fill={col} />
        <clipPath id={clip}><circle r={r} /></clipPath>
        {url ? (
          <image href={url} x={-r} y={-r} width={r * 2} height={r * 2} preserveAspectRatio="xMidYMid slice" clipPath={`url(#${clip})`} />
        ) : (
          <>
            <circle r={r} fill="#15151b" />
            <text className="mono" y={r * 0.3} fontSize={r * 0.82} textAnchor="middle">{initials(c.face)}</text>
          </>
        )}
        <circle r={r} className="rim" />
      </g>
      {label && <text className="tname" y={r + 20} textAnchor="middle">{c.face}</text>}
    </g>
  );
}

export function MoralMap({ profiles, visible, focus, step = null, onPick, onHover, solo = false }: {
  profiles: Record<string, Profile>;
  visible: Set<string>;
  /** The character whose arc is drawn (hovered on the home map, the subject on a character page). */
  focus: string | null;
  step?: number | null;
  onPick: (id: string) => void;
  onHover?: (id: string | null) => void;
  /** Small inset on a character page. */
  solo?: boolean;
}) {
  const W = solo ? 1000 : 1600, H = solo ? 720 : 900;
  const L = solo ? 56 : 90, R = W - (solo ? 36 : 70), T = solo ? 40 : 60, B = H - (solo ? 56 : 80);
  const X = (x: number) => L + (x / 100) * (R - L);
  const Y = (y: number) => B - (y / 100) * (B - T);
  const r = solo ? 17 : 31;

  const layout = useMemo(
    () => relax(CHARACTERS.filter((c) => visible.has(c.id)).map((c) => ({ id: c.id, x: X(profiles[c.id].pos.x), y: Y(profiles[c.id].pos.y) })), r * 2 + (solo ? 4 : 10), { L, R, T, B }, r),
    // geometry depends only on mode
    [profiles, visible, solo], // eslint-disable-line react-hooks/exhaustive-deps
  );

  const p = focus ? profiles[focus] : null;
  const c = focus ? CHARACTERS.find((q) => q.id === focus)! : null;
  const arc = p ? p.arc.map((q) => ({ x: X(q.x), y: Y(q.y) })) : [];
  const midX = X(50), midY = Y(50);
  const at = p && (step === null || step === undefined ? layout[p.id] ?? { x: X(p.pos.x), y: Y(p.pos.y) } : arc[step]);
  // The focused character's story: dots, line, face/mask markers and their labels (see Arc.tsx).
  const story = p && c ? arcLayout({ c, p, X, Y, W, H, solo, step, token: at || null, tokenR: solo ? 26 : 40 }) : null;

  return (
    <svg className={`map${solo ? ' solo' : ''}${focus ? ' focused' : ''}`} viewBox={`0 0 ${W} ${H}`} role="group"
      aria-label="Moral map. Left to right: clean hands to blood on their hands. Bottom to top: for themselves to for others."
      // Whatever face is under the pointer is the one in focus; empty map, a label or leaving the map clears it.
      onPointerOver={onHover && ((e) => onHover((e.target as Element).closest('[data-id]')?.getAttribute('data-id') ?? null))}
      onPointerLeave={onHover && (() => onHover(null))}
      onClick={onHover && ((e) => { if (!(e.target as Element).closest('[data-id]')) onHover(null); })}>
      <defs>
        <radialGradient id="glowL" cx="30%" cy="25%" r="75%"><stop offset="0" stopColor="#fbf8f2" /><stop offset="1" stopColor="#cfc7b8" /></radialGradient>
        <radialGradient id="glowD" cx="75%" cy="75%" r="80%"><stop offset="0" stopColor="#30090f" /><stop offset="1" stopColor="#09090c" /></radialGradient>
        <marker id="axD" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1L9,5L0,9L2.5,5z" fill="#3d3c44" /></marker>
        <marker id="axL" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1L9,5L0,9L2.5,5z" fill="#b4b3b9" /></marker>
        <radialGradient id="seamGlow" cx="50%" cy="50%" r="50%"><stop offset="0" stopColor="#e11d2e" stopOpacity=".22" /><stop offset="1" stopColor="#e11d2e" stopOpacity="0" /></radialGradient>
        <linearGradient id="vignette" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#000" stopOpacity=".10" /><stop offset=".18" stopColor="#000" stopOpacity="0" /><stop offset=".82" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#000" stopOpacity=".14" /></linearGradient>
        <marker id="arrow" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0L10,5L0,10z" fill="#e11d2e" /></marker>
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
        {QUADS.map((q) => {
          const right = q.x > 50, top = q.y > 50, ink = right ? '#f2efe8' : '#141418';
          const x = right ? R - 4 : L + 4, anchor = right ? 'end' : 'start';
          const ty = top ? T + (solo ? 34 : 64) : B - (solo ? 10 : 36);
          return (
            <g key={q.name}>
              <text x={x} y={ty} textAnchor={anchor} fill={ink}>{q.name}</text>
              {!solo && <text className="qline" x={x} y={ty + 30} textAnchor={anchor} fill={ink}>{q.line}</text>}
            </g>
          );
        })}
      </g>
      {(() => {
        // Axis names sit beside the seam, with an arrow pointing the way each one grows.
        const len = solo ? 150 : 250, ax = solo ? 22 : 34, ay = H - (solo ? 30 : 44), gap = 18;
        return (
          <g className="ax">
            <text x={midX - gap} y={ay} textAnchor="end" fill="#3d3c44">Clean hands</text>
            <line x1={midX - gap} x2={midX - gap - len} y1={ay + 16} y2={ay + 16} stroke="#3d3c44" markerEnd="url(#axD)" />
            <text x={midX + gap} y={ay} fill="#b4b3b9">Blood on their hands</text>
            <line x1={midX + gap} x2={midX + gap + len + 40} y1={ay + 16} y2={ay + 16} stroke="#b4b3b9" markerEnd="url(#axL)" />
            <text x={ax} y={midY - gap} fill="#3d3c44" transform={`rotate(-90 ${ax} ${midY - gap})`}>For others</text>
            <line x1={ax + 16} x2={ax + 16} y1={midY - gap} y2={midY - gap - len} stroke="#3d3c44" markerEnd="url(#axD)" />
            <text x={ax} y={midY + gap} fill="#3d3c44" transform={`rotate(-90 ${ax} ${midY + gap})`} textAnchor="end">For themselves</text>
            <line x1={ax + 16} x2={ax + 16} y1={midY + gap} y2={midY + gap + len} stroke="#3d3c44" markerEnd="url(#axD)" />
          </g>
        );
      })()}

      {CHARACTERS.filter((q) => visible.has(q.id) && q.id !== focus).map((q) => (
        <Token key={q.id} id={q.id} x={layout[q.id].x} y={layout[q.id].y} r={r} state={focus ? 'dim' : 'norm'} label={false} onPick={onPick} onHover={onHover} />
      ))}

      {/* Names in a second pass, so a neighbouring face never covers one. */}
      {!solo && !focus && (
        <g className="labels" aria-hidden>
          {(() => {
            const ids = CHARACTERS.filter((q) => visible.has(q.id)).map((q) => q.id);
            const ys = placeLabels(ids, layout, r);
            return ids.map((id) => (
              <text key={id} className="tname" x={layout[id].x} y={ys[id]} textAnchor="middle">{BY_NAME[id]}</text>
            ));
          })()}
        </g>
      )}

      {p && c && story && (
        <ArcTrail key={p.id} L={story} uid={`st-${p.id}${solo ? '-s' : ''}`} W={W} H={H} solo={solo} step={step}
          label={`${c.face}'s story, in order: ${c.moments.map((m, i) => `${i + 1}. ${m.title}`).join(', ')}.`} />
      )}

      {p && at && <Token key={`f-${p.id}`} id={p.id} x={at.x} y={at.y} r={solo ? 26 : 40} state="focus" label={false} onPick={onPick} onHover={onHover} />}
      {c && story && <ArcTags key={`t-${c.id}`} L={story} n={c.moments.length} />}
    </svg>
  );
}
