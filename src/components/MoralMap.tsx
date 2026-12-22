import { useMemo, type CSSProperties } from 'react';
import { BY_ID, UNIVERSES } from '../data/characters';
import { HISTORIES } from '../data/v3/histories';
import { faceUrl } from '../lib/art';

export type Point = { x: number; y: number };
type Box = { L: number; R: number; T: number; B: number };

/** Push overlapping faces apart so everyone stays visible, without ever changing anyone's quarter of the map. */
function relax(points: (Point & { id: string })[], r: number, gap: number, box: Box) {
  const p = points.map(q => ({ ...q, tx: q.x, ty: q.y }));
  const mx = (box.L + box.R) / 2, my = (box.T + box.B) / 2;
  const min = 2 * r + gap;
  for (let round = 0; round < 160; round++) {
    for (let i = 0; i < p.length; i++) for (let j = i + 1; j < p.length; j++) {
      const a = p[i], b = p[j];
      let dx = b.tx - a.tx, dy = b.ty - a.ty, d = Math.hypot(dx, dy);
      if (d < 0.01) { dx = 1; dy = 0.5; d = 1.1; }
      if (d < min) {
        const push = (min - d) / 2 / d;
        a.tx -= dx * push; a.ty -= dy * push; b.tx += dx * push; b.ty += dy * push;
      }
    }
    for (const q of p) {
      // Early rounds pull faces toward their true place. Later rounds only separate them.
      if (round < 110) { q.tx += (q.x - q.tx) * 0.04; q.ty += (q.y - q.ty) * 0.04; }
      q.tx = q.x < mx ? Math.min(mx - r, q.tx) : Math.max(mx + r, q.tx);
      q.ty = q.y > my ? Math.max(my + 1, q.ty) : Math.min(my - 1, q.ty);
      q.tx = Math.max(box.L + r, Math.min(box.R - r, q.tx));
      q.ty = Math.max(box.T + r, Math.min(box.B - r, q.ty));
    }
  }
  return Object.fromEntries(p.map(q => [q.id, { x: q.tx, y: q.ty }]));
}

/** The four quarters, named for who lives there. */
const QUARTERS = [
  { name: 'Guardians', line: 'Little harm, for others', right: false, top: true },
  { name: 'Dirty hands', line: 'Real harm, for others', right: true, top: true },
  { name: 'Drifters', line: 'Little harm, for themselves', right: false, top: false },
  { name: 'Predators', line: 'Real harm, for themselves', right: true, top: false },
];

// Faces stay between T and B. The names of the quarters sit outside that band, so nobody covers them.
const WIDE = { W: 1600, H: 900, L: 96, R: 1540, T: 94, B: 774, r: 32, gap: 10 };
const TALL = { W: 1000, H: 1360, L: 86, R: 968, T: 122, B: 1172, r: 39, gap: 8 };

type Props = {
  ids: string[]; selected: string | null; compact?: boolean; onPick: (id: string) => void;
  /** Decisions followed so far, oldest first. The chosen face stands on the last one. */
  trail?: Point[];
  /** Your own place, after the test. */
  you?: Point;
};

export function MoralMap({ ids, selected, compact = false, onPick, trail, you }: Props) {
  const g = compact ? TALL : WIDE;
  const X = (x: number) => g.L + (x / 100) * (g.R - g.L);
  const Y = (y: number) => g.B - (y / 100) * (g.B - g.T);
  const layout = useMemo(() => {
    const { L, R, T, B, r, gap } = compact ? TALL : WIDE;
    return relax(ids.map(id => {
      const { x, y } = HISTORIES[id].summary.position;
      return { id, x: L + (x / 100) * (R - L), y: B - (y / 100) * (B - T) };
    }), r, gap, { L, R, T, B });
  }, [ids, compact]);
  const place = ({ x, y }: Point) => ({ left: (x / g.W) * 100 + '%', top: (y / g.H) * 100 + '%' });
  const midX = X(50), midY = Y(50);
  // The chosen face is drawn larger, so the most extreme places stop short of the edge by its full size.
  const big = g.r * 1.3 + 8;
  const within = (p: Point) => ({
    x: Math.max(g.L + big, Math.min(g.R - big, X(p.x))),
    y: Math.max(g.T + big, Math.min(g.B - big, Y(p.y))),
  });
  const walked = trail?.length ? trail.map(within) : null;
  const edge = compact ? 26 : 34;
  const low = g.H - (compact ? 44 : 20);

  return <div className={'moral-map' + (compact ? ' tall' : '') + (walked ? ' walking' : '')}
    style={{ aspectRatio: `${g.W} / ${g.H}`, '--size': (200 * g.r) / g.W + 'cqw', '--rim': (100 * (edge + 14)) / g.W + 'cqw' } as CSSProperties}>
    <svg viewBox={`0 0 ${g.W} ${g.H}`} aria-hidden="true">
      <rect width={midX} height={g.H} fill="#ece6dc" />
      <rect x={midX} width={g.W - midX} height={g.H} fill="#0d0d11" />
      <line x1={g.L} x2={midX} y1={midY} y2={midY} stroke="#08080b" strokeOpacity=".25" />
      <line x1={midX} x2={g.R} y1={midY} y2={midY} stroke="#ece6dc" strokeOpacity=".25" />
      <line x1={midX} x2={midX} y1="0" y2={g.H} stroke="#e11d2e" strokeWidth="4" />
      {QUARTERS.map(q => {
        // Guardians and Predators sit by the seam, because the best and worst crowd their outer corners.
        const inner = q.right !== q.top;
        const x = inner ? midX + (q.right ? 26 : -26) : q.right ? g.R : g.L;
        return <g key={q.name} className="quarter" fill={q.right ? '#ece6dc' : '#08080b'} textAnchor={q.right !== inner ? 'end' : 'start'}>
          <text x={x} y={q.top ? (compact ? 58 : 48) : g.B + (compact ? 70 : 54)}>{q.name}</text>
          <text className="line" x={x} y={q.top ? (compact ? 92 : 74) : g.B + (compact ? 104 : 78)}>{q.line}</text>
        </g>;
      })}
      <g className="scale" fill="#08080b">
        <text x={midX - 20} y={low} textAnchor="end">← Less harm</text>
        <text x={midX + 20} y={low} fill="#ece6dc">More harm →</text>
        <text textAnchor="start" transform={`translate(${edge} ${midY - 16}) rotate(-90)`}>For others →</text>
        <text textAnchor="end" transform={`translate(${edge} ${midY + 16}) rotate(-90)`}>← For themselves</text>
      </g>
      {walked && <g className="trail">{walked.slice(1).map((p, i) => {
        // Only the last few steps stay visible, so a long story never becomes a knot.
        const age = walked.length - 2 - i;
        return age < 3 && <g key={i} opacity={[1, .5, .22][age]}>
          <line x1={walked[i].x} y1={walked[i].y} x2={p.x} y2={p.y} strokeWidth={6 - age} />
          <circle cx={walked[i].x} cy={walked[i].y} r="9" />
        </g>;
      })}</g>}
    </svg>
    <ul>{ids.map(id => {
      const c = BY_ID[id], on = id === selected;
      const at = on && walked ? walked[walked.length - 1] : layout[id];
      return <li key={id} className={(on ? 'on' : '') + (at.y > g.B - (compact ? 190 : 130) ? ' above' : '')}
        style={{ ...place(at), '--map-x': (100 * at.x / g.W) + 'cqw', '--c': UNIVERSES[c.universe].color } as CSSProperties}>
        <button aria-pressed={on} onClick={() => onPick(id)}><img src={faceUrl(id)} alt="" loading="lazy" draggable={false} /><span>{c.face}</span></button>
      </li>;
    })}
      {you && <li className="you" style={place(within(you))}><b>You</b></li>}
    </ul>
  </div>;
}
