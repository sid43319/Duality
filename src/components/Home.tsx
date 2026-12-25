import { useRef, useState } from 'react';
import { Atlas } from './Atlas';
import { Dilemma } from './Dilemma';
import { Method } from './Method';
import type { Section } from './Nav';
import { Poster } from './Poster';
import { Rankings } from './Rankings';
import { Questions, Tiers } from './Tiers';
import { Versus } from './Versus';
import { Worlds } from './Worlds';
import { WhatIf } from './WhatIf';
import { Would } from './Would';
import { Yours } from './Yours';
import '../styles/yours.css';
import '../styles/whatif.css';

function Landing() {
  const [featured, setFeatured] = useState('anakin');
  const map = useRef<HTMLDivElement>(null);
  return <>
    <Tiers />
    <Questions />
    <Poster onFeature={setFeatured} explore={() => {
      map.current?.focus({ preventScroll: true });
      map.current?.scrollIntoView();
    }} />
    {/* The map opens on whoever the poster is showing. */}
    <div ref={map} tabIndex={-1} className="landing-map"><Atlas key={featured} start={featured} /></div>
    <Dilemma />
  </>;
}

/** `rest` is what follows the section in the address, such as #versus/anakin/zuko. */
export function Home({ section, rest }: { section: Section; rest: string[] }) {
  return <main className="home">
    {section === 'spotlight' && <Landing />}
    {section === 'yours' && <Yours key={rest[0]} code={rest[0]} />}
    {section === 'map' && <Atlas start="anakin" main />}
    {section === 'worlds' && <Worlds />}
    {section === 'would' && <Would key={rest[0]} start={rest[0]} />}
    {section === 'versus' && <Versus a={rest[0]} b={rest[1]} />}
    {section === 'whatif' && <WhatIf key={rest[0]} start={rest[0]} />}
    {section === 'rankings' && <Rankings />}
    {section === 'method' && <Method />}
  </main>;
}
