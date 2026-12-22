import { xTimeline } from '../data/v3/histories';

export function TimelineNav({ detail, selection }: { detail?: boolean; selection?: Record<string, string> }) {
  return <nav className="timeline-nav" aria-label="X-Men timeline">
    <strong>X-Men timeline</strong>
    {(['original', 'revised'] as const).map(branch => {
      const params = new URLSearchParams(selection);
      params.set('timeline', branch);
      return <a key={branch} href={'?' + params + location.hash}
        aria-current={xTimeline === branch ? 'page' : undefined}>{branch}</a>;
    })}
    {detail && <span>History splits in 1973. Only the selected timeline counts across the site.</span>}
  </nav>;
}
