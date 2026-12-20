import { useLayoutEffect, useRef, useState } from 'react';
import { AXES, type AxisKey } from '../model';

const S = 400, C = S / 2, R = 140;

const pt = (i: number, v: number) => {
  const a = -Math.PI / 2 + (i / AXES.length) * Math.PI * 2;
  return [C + Math.cos(a) * R * (v / 100), C + Math.sin(a) * R * (v / 100)];
};
const poly = (g: Record<AxisKey, number>) => AXES.map((a, i) => pt(i, g[a.key]).join(',')).join(' ');

/**
 * Six-axis fingerprint, with the cast average as a dashed outline for scale.
 * The viewBox is fitted to the drawn content after layout, so labels never clip at any width.
 */
export function Radar({ f, avg, className = 'radar' }: {
  f: Record<AxisKey, number>;
  avg: Record<AxisKey, number>;
  className?: string;
}) {
  const ref = useRef<SVGSVGElement>(null);
  const body = useRef<SVGGElement>(null);
  const [box, setBox] = useState('-110 -40 620 480');

  useLayoutEffect(() => {
    const svg = ref.current, g = body.current;
    if (!svg || !g) return;
    const fit = () => {
      try {
        const b = g.getBBox();
        if (!b.width) return;
        const pad = 6;
        setBox(`${Math.floor(b.x - pad)} ${Math.floor(b.y - pad)} ${Math.ceil(b.width + pad * 2)} ${Math.ceil(b.height + pad * 2)}`);
      } catch { /* not rendered yet */ }
    };
    fit();
    document.fonts?.ready.then(fit);
    // Fitting the viewBox changes the SVG's height. Watching that change can
    // alternate between two subpixel sizes and move everything below the chart.
    let width = svg.clientWidth;
    const ro = new ResizeObserver(() => {
      if (svg.clientWidth === width) return;
      width = svg.clientWidth;
      fit();
    });
    ro.observe(svg);
    return () => ro.disconnect();
  }, []);

  return (
    <svg ref={ref} className={className} viewBox={box} role="img"
      aria-label={AXES.map((a) => `${a.name} ${Math.round(f[a.key])} (cast average ${Math.round(avg[a.key])})`).join(', ')}>
      <g ref={body}>
        {[20, 40, 60, 80, 100].map((v) => (
          <polygon key={v} points={AXES.map((_, i) => pt(i, v).join(',')).join(' ')} className={`ring${v === 100 ? ' outer' : ''}`} />
        ))}
        {AXES.map((_, i) => { const [x, y] = pt(i, 100); return <line key={i} x1={C} y1={C} x2={x} y2={y} className="spoke" />; })}
        <text x={C + 5} y={C - R * 0.5 - 4} className="tick">50</text>
        <polygon points={poly(avg)} className="avg" />
        <polygon points={poly(f)} className="shape" />
        {AXES.map((a, i) => { const [x, y] = pt(i, f[a.key]); return <circle key={a.key} cx={x} cy={y} r="5" className="dot" />; })}
        {AXES.map((a, i) => {
          const [x, y] = pt(i, 100);
          const dx = x - C, dy = y - C;
          const side = Math.abs(dx) < 10 ? 'middle' : dx > 0 ? 'start' : 'end';
          const lx = x + Math.sign(Math.round(dx)) * 14;
          // Top label sits above the point, bottom label below, side labels centred on it.
          const ly = dy < -R * 0.9 ? y - 48 : dy > R * 0.9 ? y + 26 : y - 6;
          return (
            <g key={a.key} className="rlabel">
              <text x={lx} y={ly} textAnchor={side}>{a.name}</text>
              <text x={lx} y={ly + 27} textAnchor={side} className="v">{Math.round(f[a.key])}</text>
            </g>
          );
        })}
      </g>
    </svg>
  );
}
