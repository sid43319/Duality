import { useCallback, useEffect, useState } from 'react';
import { BY_ID, CHARACTERS, UNIVERSES } from './data/characters';
import { RANKS, profile, type Profile, type RankKey } from './model';
import { Home } from './components/Home';
import { SectionNav, sections, type Section } from './components/Nav';
import { Profile as ProfilePage } from './components/Profile';
import { Quiz } from './components/Quiz';
import { Webs } from './components/Webs';
import type { UniverseId } from './types';

const PROFILES: Record<string, Profile> = Object.fromEntries(CHARACTERS.map((c) => [c.id, profile(c)]));
const IDS = CHARACTERS.map((c) => c.id);
const ORDER = Object.fromEntries(
  RANKS.map((r) => [r.key, [...IDS].sort((a, b) => (PROFILES[b][r.key] ?? 0) - (PROFILES[a][r.key] ?? 0))]),
) as Record<RankKey, string[]>;
/** Routes: #/ is Spotlight, #/<id> a character, #/quiz the test, #/worlds and #/world/<universe> the webs. Old #<id> links still work. */
const route = () => {
  const h = location.hash.replace(/^#\/?/, '');
  if (Object.hasOwn(sections, h)) return h;
  if (h.startsWith('world/')) return h.slice(6) in UNIVERSES ? h : 'worlds';
  return h === 'quiz' || BY_ID[h] ? h : null;
};
/** The universe of a #/world/<u> route, or null for any other page. */
const worldOf = (id: string | null) => (id?.startsWith('world/') ? (id.slice(6) as UniverseId) : null);

export default function App() {
  const [id, setId] = useState<string | null>(route);

  useEffect(() => {
    const onHash = () => { setId(route()); scrollTo({ top: 0, behavior: 'instant' }); };
    addEventListener('hashchange', onHash);
    return () => removeEventListener('hashchange', onHash);
  }, []);

  const open = useCallback((next: string | null) => { location.hash = next ? `/${next}` : 'map'; }, []);

  const world = worldOf(id);
  const section: Section | null = world ? 'worlds' : id && (id === 'quiz' || BY_ID[id]) ? null : (id as Section | null) ?? 'spotlight';

  useEffect(() => {
    document.title = world ? `${UNIVERSES[world].name} · Worlds · Duality`
      : section ? section === 'spotlight' ? 'Duality' : sections[section] + ' · Duality'
      : id === 'quiz' ? 'The Duality test · Duality' : id ? `${BY_ID[id].face} / ${BY_ID[id].mask} · Duality` : 'Duality';
  }, [id, world, section]);

  return (
    <>
      {(section || (id && BY_ID[id])) && <SectionNav active={section} />}
      {world
        ? <Webs key={world} u={world} profiles={PROFILES} />
        : id === 'quiz'
        ? <Quiz profiles={PROFILES} open={open} />
        : section
        ? <Home section={section} profiles={PROFILES} order={ORDER} open={open} />
        : id ? <ProfilePage key={id} id={id} /> : null}
      <footer className="foot">
        <div className="foot-in">
          <div className="foot-brand">
            <a className="brand sm" href="#/"><span>DUAL</span><span>ITY</span></a>
            <p>The moral map of fiction's split souls.</p>
          </div>
          <nav className="foot-nav" aria-label="Footer">
            <a href="#map">The map</a>
            <a href="#/quiz">Take the test</a>
            <a href={`${import.meta.env.BASE_URL}characters/CREDITS.md`} target="_blank" rel="noreferrer">Image credits</a>
          </nav>
        </div>
        <p className="foot-fine">An unofficial, non-commercial fan project. Characters, names and images belong to their creators and rights holders.</p>
      </footer>
    </>
  );
}
