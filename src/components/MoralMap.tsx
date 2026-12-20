import { useMemo } from 'react';
import { CHARACTERS, UNIVERSES, firstName } from '../data/characters';
import type { Point, Profile } from '../model';
import { initials, useArt } from './Portrait';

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
      onMouseEnter={() => onHover?.(id)}
      onMouseLeave={() => onHover?.(null)}
      onFocus={() => onHover?.(id)}
      onBlur={() => onHover?.(null)}
      onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), onPick(id))}
      tabIndex={0}
      role="link"
      aria-label={`${c.face}, ${c.mask}`}
    >
      {state === 'focus' && <circle r={r + 10} className="halo" />}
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
      {label && <text className="tname" y={r + 20} textAnchor="middle">{c.mask.length <= 13 ? c.mask : firstName(c)}</text>}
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
  const face = p?.facePos && { x: X(p.facePos.x), y: Y(p.facePos.y) };
  const mask = p?.maskPos && { x: X(p.maskPos.x), y: Y(p.maskPos.y) };
  const midX = X(50), midY = Y(50);
  const at = p && (step === null || step === undefined ? layout[p.id] ?? { x: X(p.pos.x), y: Y(p.pos.y) } : arc[step]);
  const inkOn = (x: number) => (x < midX ? '#141418' : '#f2efe8');

  return (
    <svg className={`map${solo ? ' solo' : ''}${focus ? ' focused' : ''}`} viewBox={`0 0 ${W} ${H}`} role="group"
      aria-label="Moral map. Left to right: clean hands to blood on their hands. Bottom to top: for themselves to for others.">
      <defs>
        <radialGradient id="glowL" cx="30%" cy="25%" r="75%"><stop offset="0" stopColor="#fbf8f2" /><stop offset="1" stopColor="#cfc7b8" /></radialGradient>
        <radialGradient id="glowD" cx="75%" cy="75%" r="80%"><stop offset="0" stopColor="#30090f" /><stop offset="1" stopColor="#09090c" /></radialGradient>
        <marker id="arrow" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0L10,5L0,10z" fill="#e11d2e" /></marker>
      </defs>

      <rect width={midX} height={H} fill="url(#glowL)" />
      <rect x={midX} width={W - midX} height={H} fill="url(#glowD)" />
      {[25, 75].map((v) => (
        <g key={v} className="grid"><line x1={X(v)} x2={X(v)} y1={T} y2={B} /><line x1={L} x2={R} y1={Y(v)} y2={Y(v)} /></g>
      ))}
      <line x1={L} x2={R} y1={midY} y2={midY} className="axis" />
      <line x1={midX} x2={midX} y1="0" y2={H} className="seam" />

      <g className="quad">
        <text x={L + 4} y={T + (solo ? 34 : 64)} fill="#141418">Guardians</text>
        <text x={R - 4} y={T + (solo ? 34 : 64)} textAnchor="end" fill="#f2efe8">Justified sinners</text>
        <text x={L + 4} y={B - 10} fill="#141418">Drifters</text>
        <text x={R - 4} y={B - 10} textAnchor="end" fill="#f2efe8">Predators</text>
      </g>
      <g className="ax">
        <text x={midX - 16} y={H - (solo ? 20 : 28)} textAnchor="end" fill="#4b4a52">← Clean hands</text>
        <text x={midX + 16} y={H - (solo ? 20 : 28)} fill="#a5a4aa">Blood on their hands →</text>
        <text x={solo ? 22 : 34} y={Y(80)} fill="#4b4a52" transform={`rotate(-90 ${solo ? 22 : 34} ${Y(80)})`} textAnchor="middle">For others ↑</text>
        <text x={solo ? 22 : 34} y={Y(20)} fill="#4b4a52" transform={`rotate(-90 ${solo ? 22 : 34} ${Y(20)})`} textAnchor="middle">↓ For themselves</text>
      </g>

      {CHARACTERS.filter((q) => visible.has(q.id) && q.id !== focus).map((q) => (
        <Token key={q.id} id={q.id} x={layout[q.id].x} y={layout[q.id].y} r={r} state={focus ? 'dim' : 'norm'} label={false} onPick={onPick} onHover={onHover} />
      ))}

      {/* Names in a second pass, so a neighbouring face never covers one. */}
      {!solo && !focus && (
        <g className="labels" aria-hidden>
          {CHARACTERS.filter((q) => visible.has(q.id)).map((q) => (
            <text key={q.id} className="tname" x={layout[q.id].x} y={layout[q.id].y + r + 20} textAnchor="middle">{q.mask.length <= 13 ? q.mask : firstName(q)}</text>
          ))}
        </g>
      )}

      {p && c && (
        <g className="trail" key={p.id}>
          {face && mask && (
            <g className="split">
              <line x1={face.x} y1={face.y} x2={mask.x} y2={mask.y} />
              <circle cx={face.x} cy={face.y} r="8" className="face" />
              <circle cx={mask.x} cy={mask.y} r="8" className="mask" />
            </g>
          )}
          <path d={smooth(arc)} className="arc" markerEnd="url(#arrow)" />
          {arc.map((q, i) => (
            <g key={i} className={`node${step === i ? ' on' : ''}${c.moments[i].side === 'mask' ? ' m' : ''}`} transform={`translate(${q.x},${q.y})`}>
              <circle r={step === i ? 15 : 12} />
              <text y="4.5" textAnchor="middle">{i + 1}</text>
            </g>
          ))}
        </g>
      )}

      {p && at && <Token key={`f-${p.id}`} id={p.id} x={at.x} y={at.y} r={solo ? 26 : 40} state="focus" label={false} onPick={onPick} onHover={onHover} />}
      {c && face && mask && (
        <g className="split tags-top" aria-hidden>
          <text x={face.x} y={face.y - 16} textAnchor="middle" className="tag" fill={inkOn(face.x)}>{firstName(c)}</text>
          <text x={mask.x} y={mask.y - 16} textAnchor="middle" className="tag" fill={inkOn(mask.x)}>{c.mask}</text>
        </g>
      )}
    </svg>
  );
}
