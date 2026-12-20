import { useCallback, useEffect, useState } from 'react';
import { BY_ID, CHARACTERS } from './data/characters';
import { AXES, RANKS, fingerprint, profile, type AxisKey, type Profile, type RankKey } from './model';
import { Home } from './components/Home';
import { CharacterPage } from './components/CharacterPage';
import { Quiz } from './components/Quiz';

const PROFILES: Record<string, Profile> = Object.fromEntries(CHARACTERS.map((c) => [c.id, profile(c)]));
const IDS = CHARACTERS.map((c) => c.id);
const ORDER = Object.fromEntries(
  RANKS.map((r) => [r.key, [...IDS].sort((a, b) => (PROFILES[b][r.key] ?? 0) - (PROFILES[a][r.key] ?? 0))]),
) as Record<RankKey, string[]>;
const PRINTS = Object.fromEntries(IDS.map((id) => [id, fingerprint(PROFILES[id])]));
const AXIS_RANK = Object.fromEntries(
  AXES.map((a) => [a.key, [...IDS].sort((x, y) => PRINTS[y][a.key] - PRINTS[x][a.key])]),
) as Record<AxisKey, string[]>;
const AVG = Object.fromEntries(
  AXES.map((a) => [a.key, IDS.reduce((s, id) => s + PRINTS[id][a.key], 0) / IDS.length]),
) as Record<AxisKey, number>;

/** Routes: #/ is the map, #/<id> a character, #/quiz the test. Old #<id> links still work. */
const route = () => {
  const h = location.hash.replace(/^#\/?/, '');
  return h === 'quiz' || BY_ID[h] ? h : null;
};

export default function App() {
  const [id, setId] = useState<string | null>(route);

  useEffect(() => {
    const onHash = () => { setId(route()); scrollTo({ top: 0, behavior: 'instant' }); };
    addEventListener('hashchange', onHash);
    return () => removeEventListener('hashchange', onHash);
  }, []);

  const open = useCallback((next: string | null) => { location.hash = next ? `/${next}` : '/'; }, []);

  useEffect(() => {
    document.title = id === 'quiz' ? 'The Duality test · Duality' : id ? `${BY_ID[id].face} / ${BY_ID[id].mask} · Duality` : 'Duality';
  }, [id]);

  return (
    <>
      {id === 'quiz'
        ? <Quiz profiles={PROFILES} open={open} />
        : id
        ? <CharacterPage key={id} id={id} profiles={PROFILES} avg={AVG} ranks={AXIS_RANK} open={open} />
        : <Home profiles={PROFILES} order={ORDER} open={open} />}
      <footer className="foot">
        <div className="foot-in">
          <div className="foot-brand">
            <a className="brand sm" href="#/"><span>DUAL</span><span>ITY</span></a>
            <p>The moral map of fiction's split souls.</p>
          </div>
          <nav className="foot-nav" aria-label="Footer">
            <a href="#/">The map</a>
            <a href="#/quiz">Take the test</a>
            <a href={`${import.meta.env.BASE_URL}characters/CREDITS.md`} target="_blank" rel="noreferrer">Image credits</a>
          </nav>
        </div>
        <p className="foot-fine">An unofficial, non-commercial fan project. Characters, names and images belong to their creators and rights holders.</p>
      </footer>
    </>
  );
}
