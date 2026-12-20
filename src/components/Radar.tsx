import { AXES, type AxisKey } from '../model';

/** Six-axis fingerprint, with the cast average as a dashed outline for scale. */
export function Radar({ f, avg }: { f: Record<AxisKey, number>; avg: Record<AxisKey, number> }) {
  const S = 420, C = S / 2, R = 150;
  const pt = (i: number, v: number) => {
    const a = -Math.PI / 2 + (i / AXES.length) * Math.PI * 2;
    return [C + Math.cos(a) * R * (v / 100), C + Math.sin(a) * R * (v / 100)];
  };
  const poly = (g: Record<AxisKey, number>) => AXES.map((a, i) => pt(i, g[a.key]).join(',')).join(' ');
  return (
    <svg className="radar" viewBox={`0 0 ${S} ${S}`} role="img" aria-label={AXES.map((a) => `${a.name} ${Math.round(f[a.key])}`).join(', ')}>
      {[25, 50, 75, 100].map((v) => <polygon key={v} points={AXES.map((_, i) => pt(i, v).join(',')).join(' ')} className="ring" />)}
      {AXES.map((_, i) => { const [x, y] = pt(i, 100); return <line key={i} x1={C} y1={C} x2={x} y2={y} className="spoke" />; })}
      <polygon points={poly(avg)} className="avg" />
      <polygon points={poly(f)} className="shape" />
      {AXES.map((a, i) => { const [x, y] = pt(i, f[a.key]); return <circle key={a.key} cx={x} cy={y} r="4.5" className="dot" />; })}
      {AXES.map((a, i) => {
        const [x, y] = pt(i, 128);
        const anchor = Math.abs(x - C) < 10 ? 'middle' : x > C ? 'start' : 'end';
        return (
          <g key={a.key} className="rlabel">
            <text x={x} y={y - 4} textAnchor={anchor}>{a.name}</text>
            <text x={x} y={y + 16} textAnchor={anchor} className="v">{Math.round(f[a.key])}</text>
          </g>
        );
      })}
    </svg>
  );
}
