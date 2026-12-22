import type { CSSProperties } from 'react';
import type { Step } from '../data/v3/histories';

/** Phones squeeze the path toward the middle so every label fits beside its point. */
const NARROW = 0.55;

/**
 * The seam turned on its side: one red line through every decision, bone for light, black for dark.
 * Wide screens read it left to right. On phones the same line runs down the page.
 */
export function Path({ steps, onPick }: { steps: Step[]; onPick: (t: Step) => void }) {
  const points = steps.map((t, i) => [((i + 0.5) / steps.length) * 100, 86 - t.reading.light * 0.72]);
  const line = (pairs: number[][]) => <polyline points={pairs.map(p => p.join(',')).join(' ')} vectorEffect="non-scaling-stroke" />;
  return <div className="path" style={{ '--n': steps.length } as CSSProperties}>
    <span className="path-top">Lighter choices</span>
    <span className="path-end">Darker choices</span>
    <svg className="across" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">{line(points)}</svg>
    <svg className="down" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">{line(points.map(([a, v]) => [50 + (v - 50) * NARROW, a]))}</svg>
    <ol>
      {steps.map((t, i) => {
        const [along, v] = points[i];
        const bright = v <= 50;
        return <li key={t.scene.title} className={bright ? 'bright' : 'deep'}
          style={{ '--along': along + '%', '--v': v + '%', '--narrow': 50 + (v - 50) * NARROW + '%' } as CSSProperties}>
          <button onClick={() => onPick(t)}><i aria-hidden="true" /><span>{t.scene.title}</span></button>
        </li>;
      })}
    </ol>
  </div>;
}
