import { useRef, useState } from 'react';
import type { Profile, RankKey } from '../model';
import type { UniverseId } from '../types';
import { Atlas } from './Atlas';
import { Dilemma } from './Dilemma';
import { Method, Worlds } from './HomeParts';
import type { Section } from './Nav';
import { Poster } from './Poster';
import { Rankings } from './Rankings';

function Landing() {
  const [featured, setFeatured] = useState('anakin');
  const map = useRef<HTMLDivElement>(null);
  return <>
    <Poster onFeature={setFeatured} explore={() => {
      map.current?.focus({ preventScroll: true });
      map.current?.scrollIntoView();
    }} />
    {/* The map opens on whoever the poster is showing. */}
    <div ref={map} tabIndex={-1} className="landing-map"><Atlas key={featured} start={featured} /></div>
    <Dilemma />
  </>;
}

export function Home({ section, profiles, order, open }: {
  section: Section;
  profiles: Record<string, Profile>;
  order: Record<RankKey, string[]>;
  open: (id: string) => void;
}) {
  return <main className="home">
    {section === 'spotlight' && <Landing />}
    {section === 'map' && <Atlas start="anakin" />}
    {section === 'rankings' && <div className="wrap"><Rankings order={order} profiles={profiles} onPick={open} /></div>}
    {section === 'worlds' && <div className="wrap"><Worlds only={null} onSolo={(u: UniverseId | null) => { location.hash = u ? '/world/' + u : 'worlds'; }} /></div>}
    {section === 'method' && <div className="wrap"><Method /></div>}
  </main>;
}
