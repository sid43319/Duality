import { useEffect, useMemo, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { BY_ID, CHARACTERS, UNIVERSES, firstName } from '../data/characters';
import { HISTORIES, mainTelling, stepsIn, tellings, worldOf } from '../data/v3/histories';
import { identityCopy, journeyCopy, telling } from '../data/v3/copy';
import { opening, stillUrl } from '../lib/art';
import { MoralMap } from './MoralMap';
import { TimelineNav } from './TimelineNav';

/** True while the media query matches; follows resizes. */
export function useMedia(query: string) {
  const [on, setOn] = useState(() => matchMedia(query).matches);
  useEffect(() => {
    const m = matchMedia(query);
    const update = () => setOn(m.matches);
    update();
    m.addEventListener('change', update);
    return () => m.removeEventListener('change', update);
  }, [query]);
  return on;
}

/** The moral map with a panel that introduces one person, then walks through their choices one by one. */
export function Atlas({ start, world, main }: { start: string; world?: string; main?: boolean }) {
  // On its own page the map is the page title.
  const Title = main ? 'h1' : 'h2';
  const Scene = main ? 'h2' : 'h3';
  const compact = useMedia('(max-width: 700px)');
  const params = new URLSearchParams(main ? location.search : '');
  const filter = params.get('world') ?? '';
  const [only, setOnly] = useState(world ?? (Object.hasOwn(UNIVERSES, filter) ? filter : ''));
  const [id, setId] = useState(() => {
    const cast = CHARACTERS.filter(c => !only || c.universe === only);
    return cast.find(c => c.id === (params.get('person') ?? start))?.id ?? cast[0].id;
  });
  const [version, setVersion] = useState('');
  const [step, setStep] = useState(-1);
  const heading = useRef<HTMLHeadingElement>(null);
  const begin = useRef<HTMLButtonElement>(null);
  const cast = useMemo(() => CHARACTERS.filter(c => !only || c.universe === only), [only]);
  const ids = useMemo(() => cast.map(c => c.id), [cast]);
  const { summary, byContinuity } = HISTORIES[id];
  const wording = identityCopy(summary, HISTORIES[id].timeline);
  const versions = tellings(id);
  // Films, shows, books and games are separate stories, so a walk always follows one of them.
  const told = version || mainTelling(id) || versions[0] || '';
  const steps = stepsIn(id, told).filter(t => t.reading.weight);
  const now = steps[step];
  const journey = (byContinuity[told] ?? summary).journey;
  const still = now && stillUrl(id, now.scene.still);

  function pick(next: string) { setId(next); setVersion(''); setStep(-1); }
  function walk(to: number) {
    // Draw the new step first, so there is something to move focus to.
    flushSync(() => setStep(to));
    (heading.current ?? begin.current)?.focus({ preventScroll: true });
  }

  return <>
  {main && <TimelineNav selection={{ world: only, person: id }} />}
  <section className="atlas" aria-label="The moral map">
    <div className="atlas-head">
      <Title>The moral map</Title>
      <p>How far will they go, and who is it for?</p>
      {!world && <select aria-label="Filter by world" value={only} onChange={e => {
        setOnly(e.target.value);
        pick(CHARACTERS.find(c => !e.target.value || c.universe === e.target.value)!.id);
      }}>
        <option value="">All worlds</option>
        {Object.entries(UNIVERSES).map(([key, u]) => <option key={key} value={key}>{u.name}</option>)}
      </select>}
    </div>
    <div className="atlas-body">
      <div className="atlas-map"><MoralMap ids={ids} selected={id} compact={compact} onPick={pick}
        trail={now ? steps.slice(0, step + 1).map(t => t.reading) : undefined} /></div>
      <aside>
        <div className={'atlas-art' + (now ? '' : ' split')} key={id + step}>
          {now ? still && <img src={still} alt="" /> : opening(id).map(({ src, focus }) => <img key={src} src={src} alt="" style={{ objectPosition: focus }} />)}
        </div>
        <div className="atlas-text">
          {now ? <>
            <p className="when">Choice {step + 1} of {steps.length} · {now.scene.source ?? now.scene.when}</p>
            <Scene ref={heading} tabIndex={-1}>{now.scene.title}</Scene>
            <p>{now.scene.setup}</p>
            <p><b>{now.scene.choice}</b></p>
            <div className="atlas-steps">
              <button onClick={() => walk(step - 1)}>← {step ? 'Back' : 'Overview'}</button>
              {step + 1 < steps.length ? <button className="go" onClick={() => walk(step + 1)}>Next choice →</button>
                : <a className="go" href={'#/' + id}>See the verdict →</a>}
            </div>
          </> : <>
            <p className="when">{worldOf(id).name}</p>
            <select className="atlas-name" aria-label="Character" value={id} onChange={e => pick(e.target.value)}>
              {cast.map(c => <option key={c.id} value={c.id}>{c.face}</option>)}
            </select>
            <p>{BY_ID[id].intro}</p>
            <p className="label" aria-live="polite">{wording.name}</p>
            <p className="ask">{wording.line}</p>
            {versions.length > 1 && <label>Follow them in <select value={told} onChange={e => setVersion(e.target.value)}>
              {versions.map(v => <option key={v} value={v}>{telling(v)}</option>)}
            </select></label>}
            {journey && <p className="when">Their path: {journeyCopy(journey.pattern, steps).name.toLowerCase()}</p>}
            <div className="atlas-steps">
              <button ref={begin} className="go" onClick={() => walk(0)}>Walk through {steps.length} choices →</button>
              <a href={'#/' + id}>{firstName(BY_ID[id])}’s full story ↗</a>
            </div>
          </>}
        </div>
      </aside>
    </div>
  </section></>;
}
