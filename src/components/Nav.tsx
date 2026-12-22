export const sections = { spotlight: 'Spotlight', map: 'Map', worlds: 'Worlds', rankings: 'Rankings', method: 'Model' };
export type Section = keyof typeof sections;

export function SectionNav({ active }: { active: Section | null }) {
  return <header className="topbar">
    <a className="brand" href="#/" aria-label="Duality home"><span>DUAL</span><span>ITY</span></a>
    <nav className="topnav" aria-label="Sections">
      {Object.entries(sections).map(([key, label]) => (
        <a key={key} href={key === 'spotlight' ? '#/' : '#' + key} aria-current={key === active ? 'page' : undefined}>{label}</a>
      ))}
    </nav>
    <a className="quiz-cta" href="#/quiz">Take the test</a>
  </header>;
}
