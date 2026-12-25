import { useEffect, useRef } from 'react';

export const sections = { spotlight: 'Tier list', yours: 'Make yours', map: 'Map', worlds: 'Worlds', would: 'Would they?', versus: 'Versus', whatif: 'What if?', rankings: 'Rankings', method: 'Model' };
export type Section = keyof typeof sections;

/** On phones these rows scroll sideways, so keep the current page in view. */
export function useScrolledToCurrent(current: string | null) {
  const row = useRef<HTMLElement>(null);
  useEffect(() => {
    const show = () => {
      const link = row.current?.querySelector<HTMLElement>('[aria-current]');
      if (link) row.current!.scrollTo({ left: link.offsetLeft - (innerWidth - link.offsetWidth) / 2, behavior: 'instant' });
    };
    show();
    // The names get wider once the real font arrives.
    document.fonts.ready.then(show);
  }, [current]);
  return row;
}

export function SectionNav({ active }: { active: Section | null }) {
  const nav = useScrolledToCurrent(active);
  return <header className="topbar">
    <a className="brand" href="#/" aria-label="Duality home"><span>DUAL</span><span>ITY</span></a>
    <nav className="topnav" aria-label="Sections" ref={nav}>
      {Object.entries(sections).map(([key, label]) => (
        <a key={key} href={key === 'spotlight' ? '#/' : '#' + key} aria-current={key === active ? 'page' : undefined}>{label}</a>
      ))}
    </nav>
    <a className="quiz-cta" href="#/quiz">Take the test</a>
  </header>;
}
