import { useLayoutEffect, useRef, useState } from 'react';
import { AXES, level, tierOf, type AxisKey } from '../model';

const S = 400, C = S / 2, R = 140;

const pt = (i: number, v: number) => {
  const a = -Math.PI / 2 + (i / AXES.length) * Math.PI * 2;
  return [C + Math.cos(a) * R * (Math.max(0, Math.min(100, v)) / 100), C + Math.sin(a) * R * (Math.max(0, Math.min(100, v)) / 100)];
};
const poly = (g: Record<AxisKey, number>) => AXES.map((a, i) => pt(i, g[a.key]).join(',')).join(' ');

/**
 * Six-axis fingerprint, with the cast average as a dashed outline for scale.
 * `words` labels each axis with its plain-language level instead of a number.
 * `ghost` draws a second shape (the story as told) behind a rewritten one.
 * The viewBox is fitted to the drawn content after layout, so labels never clip at any width.
 */
export function Radar({ f, at, avg, ghost, words = false, never = [], className = 'radar' }: {
  f: Record<AxisKey, number>;
  /** Values the labels describe, when the shape is mid-animation. Defaults to f. */
  at?: Record<AxisKey, number>;
  avg?: Record<AxisKey, number>;
  ghost?: Record<AxisKey, number> | null;
  words?: boolean;
  /** Axes with nothing to score (e.g. no dark acts to defend). */
  never?: AxisKey[];
  className?: string;
}) {
  const ref = useRef<SVGSVGElement>(null);
  const body = useRef<SVGGElement>(null);
  const [box, setBox] = useState('-110 -40 620 480');
  const v = at ?? f;
  const label = (k: AxisKey) => (never.includes(k) ? 'Nothing to defend' : words ? level(k, v[k]) : String(Math.round(v[k])));
  const labelKey = AXES.map((a) => label(a.key)).join('|');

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
  }, [labelKey]);

  return (
    <svg ref={ref} className={className} viewBox={box} role="img"
      aria-label={AXES.map((a) => `${a.name}: ${label(a.key)}${avg ? ` (cast average ${Math.round(avg[a.key])})` : ''}`).join(', ')}>
      <g ref={body}>
        {[20, 40, 60, 80, 100].map((v) => (
          <polygon key={v} points={AXES.map((_, i) => pt(i, v).join(',')).join(' ')} className={`ring${v === 100 ? ' outer' : ''}`} />
        ))}
        {AXES.map((_, i) => { const [x, y] = pt(i, 100); return <line key={i} x1={C} y1={C} x2={x} y2={y} className="spoke" />; })}
        {avg && <polygon points={poly(avg)} className="avg" />}
        {ghost && <polygon points={poly(ghost)} className="ghost" />}
        <polygon points={poly(f)} className="shape" />
        {AXES.map((a, i) => { const [x, y] = pt(i, f[a.key]); return <circle key={a.key} cx={x} cy={y} r="5" className="dot" />; })}
        {AXES.map((a, i) => {
          const [x, y] = pt(i, 100);
          const dx = x - C, dy = y - C;
          const side = Math.abs(dx) < 10 ? 'middle' : dx > 0 ? 'start' : 'end';
          const lx = x + Math.sign(Math.round(dx)) * 14;
          // Top label sits above the point, bottom label below, side labels centred on it.
          const ly = dy < -R * 0.9 ? y - 48 : dy > R * 0.9 ? y + 26 : y - 6;
          const t = tierOf(v[a.key]);
          return (
            <g key={a.key} className="rlabel">
              <text x={lx} y={ly} textAnchor={side}>{a.name}</text>
              <text x={lx} y={ly + 27} textAnchor={side} className={`v${words ? ' w' : ''}`}>
                {label(a.key)}
                {words && !never.includes(a.key) && <tspan className={`tier t-${t}`} dx="8">{t}</tspan>}
              </text>
            </g>
          );
        })}
      </g>
    </svg>
  );
}
