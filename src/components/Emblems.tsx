import type { ReactNode } from 'react';
import type { UniverseId } from '../types';

/**
 * Small original emblems, one per universe. Drawn on a 24x24 grid in currentColor,
 * so they take the colour of whatever text they sit next to. No logos.
 */
const ring = (rr: number) =>
  Array.from({ length: 8 }, (_, i) => { const a = (i / 8) * Math.PI * 2; return `${(12 + Math.cos(a) * rr).toFixed(2)},${(12 + Math.sin(a) * rr).toFixed(2)}`; }).join(' ');

const PATHS: Record<UniverseId, ReactNode> = {
  // A chess king: Lelouch plays the world like a board.
  cg: (
    <g fill="currentColor">
      <path d="M6 21h12v-2.2H6z" />
      <path d="M8.6 18.8 9.8 11.5h4.4l1.2 7.3z" />
      <path d="M8 11.5h8V9.8H8z" />
      <path d="M9.3 9.8a2.7 2.7 0 0 1 5.4 0z" />
      <path d="M11.3 2.5h1.4v1.6h1.6v1.4h-1.6V7h-1.4V5.5H9.7V4.1h1.6z" />
    </g>
  ),
  // A lit blade on a short hilt.
  sw: (
    <g strokeLinecap="round" fill="none">
      <line x1="9" y1="15" x2="20.5" y2="3.5" stroke="currentColor" strokeWidth="2.6" />
      <line x1="9" y1="15" x2="20.5" y2="3.5" stroke="#fff" strokeWidth=".8" opacity=".8" />
      <line x1="3.5" y1="20.5" x2="8.3" y2="15.7" stroke="#d9dbe0" strokeWidth="3.4" />
      <line x1="6.6" y1="14.2" x2="9.8" y2="17.4" stroke="#d9dbe0" strokeWidth="1.5" />
    </g>
  ),
  // Four elements around one centre.
  atla: (
    <g>
      <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="12" cy="12" r="2.6" fill="none" stroke="currentColor" strokeWidth="1.6" />
      {[[12, 5.6], [18.4, 12], [12, 18.4], [5.6, 12]].map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r="1.7" fill="currentColor" />)}
    </g>
  ),
  // Rain over a city skyline.
  bat: (
    <g>
      <path d="M2 21v-7h3v-3h2v3h2V8h3v5h2v-3h3v4h2v-2h3v9z" fill="currentColor" />
      <g stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" opacity=".75">
        <line x1="6.5" y1="2" x2="5.2" y2="5.6" />
        <line x1="13" y1="1.5" x2="11.7" y2="5.1" />
        <line x1="19.5" y1="3" x2="18.2" y2="6.6" />
      </g>
    </g>
  ),
  // Sound rippling out: a world heard, not seen.
  dd: (
    <g fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
      <circle cx="5" cy="12" r="1.8" fill="currentColor" stroke="none" />
      <path d="M8.5 8.5a5 5 0 0 1 0 7" />
      <path d="M11.5 5.5a9.2 9.2 0 0 1 0 13" opacity=".75" />
      <path d="M14.6 2.6a13.4 13.4 0 0 1 0 18.8" opacity=".5" />
    </g>
  ),
  // A web.
  spider: (
    <g fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round">
      {Array.from({ length: 8 }, (_, i) => {
        const a = (i / 8) * Math.PI * 2;
        return <line key={i} x1="12" y1="12" x2={12 + Math.cos(a) * 10} y2={12 + Math.sin(a) * 10} />;
      })}
      <polygon points={ring(4)} />
      <polygon points={ring(7.5)} />
    </g>
  ),
  // A wand and a spark.
  hp: (
    <g>
      <line x1="3.5" y1="20.5" x2="14" y2="10" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M18 1.8l1.1 3.1 3.1 1.1-3.1 1.1L18 10.2l-1.1-3.1L13.8 6l3.1-1.1z" fill="currentColor" />
      <circle cx="21" cy="12.5" r="1" fill="currentColor" opacity=".7" />
      <circle cx="11" cy="3.5" r=".9" fill="currentColor" opacity=".7" />
    </g>
  ),
  // A meteor falling on Smallville.
  sv: (
    <g fill="currentColor">
      <circle cx="16" cy="15" r="4.2" />
      <path d="M13.2 12.4 4 3.2M11.6 15.2 3 10.4M15.4 11 11.2 3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" opacity=".6" fill="none" />
    </g>
  ),
  // Class rankings: who climbs, who falls.
  cote: (
    <g fill="currentColor">
      <rect x="3" y="15" width="4.6" height="6" rx=".6" opacity=".55" />
      <rect x="9.7" y="10" width="4.6" height="11" rx=".6" opacity=".8" />
      <rect x="16.4" y="4" width="4.6" height="17" rx=".6" />
    </g>
  ),
};

export function Emblem({ u, size = 16, className = '' }: { u: UniverseId; size?: number; className?: string }) {
  return (
    <svg className={`emblem ${className}`} width={size} height={size} viewBox="0 0 24 24" aria-hidden focusable="false">
      {PATHS[u]}
    </svg>
  );
}
