import { useEffect, useRef, useState } from 'react';
import { Home } from './components/Home';
import { SectionNav, sections, type Section } from './components/Nav';
import { DossierPage } from './components/Dossier';
import { Quiz } from './components/Quiz';
import { World } from './components/Worlds';
import { BY_ID, UNIVERSES } from './data/characters';
import type { UniverseId } from './types';
import { TimelineNav } from './components/TimelineNav';

type Page =
  | { kind: 'section'; section: Section; rest: string[] }
  | { kind: 'world'; u: UniverseId }
  | { kind: 'person'; id: string }
  | { kind: 'quiz' };

/** Routes: #/ is Spotlight, #<section>, #would/<question>, #versus/<a>/<b>, #yours/<shared list>, #whatif/<character>, #/world/<universe>, #/quiz and #/<character>. Anything else lands on Spotlight. */
function route(): Page {
  const h = location.hash.replace(/^#\/?/, '');
  if (h === 'quiz') return { kind: 'quiz' };
  if (h.startsWith('world/')) {
    const u = h.slice(6);
    return Object.hasOwn(UNIVERSES, u) ? { kind: 'world', u: u as UniverseId } : { kind: 'section', section: 'worlds', rest: [] };
  }
  if (Object.hasOwn(BY_ID, h)) return { kind: 'person', id: h };
  const [head, ...rest] = h.split('/');
  return { kind: 'section', section: Object.hasOwn(sections, head) ? head as Section : 'spotlight', rest };
}

const title = (page: Page) => page.kind === 'quiz' ? 'Take the test'
  : page.kind === 'world' ? UNIVERSES[page.u].name
  : page.kind === 'person' ? BY_ID[page.id].face
  : page.section === 'spotlight' ? '' : sections[page.section];

export default function App() {
  const [page, setPage] = useState(route);
  const content = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onHash = () => {
      setPage(route());
      scrollTo({ top: 0, behavior: 'instant' });
      // Start keyboard and screen reader users at the top of the new page.
      content.current?.focus({ preventScroll: true });
    };
    addEventListener('hashchange', onHash);
    return () => removeEventListener('hashchange', onHash);
  }, []);

  useEffect(() => {
    const name = title(page);
    document.title = name ? name + ' · Duality' : "Duality · The moral map of fiction's split souls";
  }, [page]);

  return <>
    {/* A button, because the address after # is already the page. */}
    <button className="skip" onClick={() => content.current?.focus()}>Skip to the page</button>
    {page.kind !== 'quiz' && <SectionNav active={page.kind === 'section' ? page.section : page.kind === 'world' ? 'worlds' : null} />}
    <div ref={content} className="content" tabIndex={-1}>
      {((page.kind === 'person' && BY_ID[page.id].universe === 'xmen') ||
        (page.kind === 'world' && page.u === 'xmen')) && <TimelineNav detail />}
      {page.kind === 'section' && <Home section={page.section} rest={page.rest} />}
      {page.kind === 'world' && <World key={page.u} u={page.u} />}
      {page.kind === 'person' && <DossierPage key={page.id} id={page.id} />}
      {page.kind === 'quiz' && <Quiz />}
    </div>
    <footer className="foot">
      <div>
        <a className="brand" href="#/" aria-label="Duality home"><span>DUAL</span><span>ITY</span></a>
        <nav aria-label="Footer">
          <a href="#yours">Make your tier list</a>
          <a href="#map">Map</a>
          <a href="#worlds">Worlds</a>
          <a href="#would">Would they?</a>
          <a href="#versus">Versus</a>
          <a href="#whatif">What if?</a>
          <a href="#rankings">Rankings</a>
          <a href="#method">How we judge</a>
          <a href="#/quiz">Take the test</a>
          <a href={`${import.meta.env.BASE_URL}characters/CREDITS.md`} target="_blank" rel="noreferrer">Image credits</a>
        </nav>
      </div>
      <p>An unofficial, non-commercial fan project. Characters, names and images belong to their creators and rights holders.</p>
    </footer>
  </>;
}
