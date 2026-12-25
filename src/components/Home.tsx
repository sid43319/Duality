import { useRef, useState } from 'react';
import { Atlas } from './Atlas';
import { Dilemma } from './Dilemma';
import { Method } from './Method';
import type { Section } from './Nav';
import { Poster } from './Poster';
import { Rankings } from './Rankings';
import { Tiers } from './Tiers';
import { Worlds } from './Worlds';

function Landing() {
  const [featured, setFeatured] = useState('anakin');
  const map = useRef<HTMLDivElement>(null);
  return <>
    <Tiers />
    <Poster onFeature={setFeatured} explore={() => {
      map.current?.focus({ preventScroll: true });
      map.current?.scrollIntoView();
    }} />
    {/* The map opens on whoever the poster is showing. */}
    <div ref={map} tabIndex={-1} className="landing-map"><Atlas key={featured} start={featured} /></div>
    <Dilemma />
  </>;
}

export function Home({ section }: { section: Section }) {
  return <main className="home">
    {section === 'spotlight' && <Landing />}
    {section === 'map' && <Atlas start="anakin" main />}
    {section === 'worlds' && <Worlds />}
    {section === 'rankings' && <Rankings />}
    {section === 'method' && <Method />}
  </main>;
}
