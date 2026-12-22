import { useMemo, useRef, useState, type CSSProperties } from 'react';
import { BY_ID, CHARACTERS, UNIVERSES } from '../data/characters';
import { profileV3 } from '../data/v3';
import type { UniverseId } from '../types';
import { MoralMap } from './MoralMap';

const histories = Object.fromEntries(CHARACTERS.map(c => {
  const h = profileV3(c);
  if (!h.summary) throw new Error('Missing placement for ' + c.id);
  return [c.id, { ...h, summary: h.summary }] as const;
}));
const features = {
  anakin: {
    left: 'Anakin Skywalker', right: 'Darth Vader', question: 'Can one act redeem a life?',
    images: ['/characters/hero/anakin-face.webp', '/characters/hero/anakin-mask.webp'],
  },
  hermione: {
    left: 'Staying with Harry', right: 'Wiping her parents', question: 'Can love excuse taking away a choice?',
    images: ['/scenes/hermione-7.webp', '/scenes/hermione-5.webp'],
  },
};
type Feature = keyof typeof features;

function Portrait({ id, change, explore }: { id: Feature; change: (id: Feature) => void; explore: () => void }) {
  const [split, setSplit] = useState(50);
  const { left, right, question, images } = features[id];
  const next = id === 'anakin' ? 'hermione' : 'anakin';
  return <section className={'poster ' + id} style={{ '--split': split + '%' } as CSSProperties}>
    <div className="poster-art">
      {images.map(src => <img key={src} src={src} alt="" draggable={false} />)}
      <div className="poster-line"><span aria-hidden="true">‹　›</span></div>
      <input type="range" min={0} max={100} value={split} aria-label="Reveal either side of the portrait"
        aria-valuetext={left + ' ' + split + '%, ' + right + ' ' + (100 - split) + '%'}
        onChange={e => setSplit(e.target.valueAsNumber)} />
    </div>
    <div className="poster-index">
      <span>{UNIVERSES[BY_ID[id].universe].name}{id === 'hermione' && ' / Hermione Granger'}</span>
      <button onClick={() => change(next)}>{BY_ID[next].face}　→</button>
    </div>
    <div className="poster-names">
      <div><small>{id === 'anakin' ? 'The face' : 'Loyalty'}</small>{left}</div>
      <div><small>{id === 'anakin' ? 'The mask' : 'Control'}</small>{right}</div>
    </div>
    <div className="poster-copy">
      <p>Drag the seam to reveal both sides</p>
      <h1>{question}</h1>
      <button className="paper-button" onClick={explore}>Explore the moral map　↓</button>
    </div>
  </section>;
}

const dilemmas = [
  ['anakin', 'Dooku', 'Take him prisoner', 'Execute him'],
  ['hermione', 'Wiping her parents', 'Change their memories', 'Let them decide'],
  ['zuko', 'The crypt', 'Stand with Iroh', 'Join Azula'],
];

function Dilemma({ item }: { item: string[] }) {
  const [id, title, a, b] = item;
  const [answer, setAnswer] = useState('');
  const { scene } = histories[id].timeline.find(t => t.scene.title === title)!;
  return <article>
    <img loading="lazy" src={'/moments/' + id + '-' + scene.still + '.webp'} alt="" />
    <small>{BY_ID[id].face}</small>
    <h3>{scene.q}</h3>
    <p>{scene.setup}</p>
    <div aria-live="polite">
      {answer ? <><strong>You chose “{answer}”</strong><p>{scene.choice}</p>
        <button onClick={() => setAnswer('')}>Choose again</button></> :
        [a, b].map(text => <button key={text} onClick={() => setAnswer(text)}>{text}　↗</button>)}
    </div>
  </article>;
}

type Props = {
  landing: boolean; compact: boolean; only: UniverseId | null;
  filter: (u: UniverseId | null) => void;
};

export function Edition({ landing, compact, only, filter }: Props) {
  const [feature, setFeature] = useState<Feature>('anakin');
  const [selected, setSelected] = useState<string>(feature);
  const [version, setVersion] = useState('');
  const [step, setStep] = useState<number | null>(null);
  const map = useRef<HTMLElement>(null);
  const cast = useMemo(() => CHARACTERS.filter(c => !only || c.universe === only), [only]);
  const visible = useMemo(() => new Set(cast.map(c => c.id)), [cast]);
  const id = visible.has(selected) ? selected : cast[0]?.id ?? feature;
  const history = histories[id];
  const branch = version && history.byContinuity[version] ? version : '';
  const summary = history.byContinuity[branch] ?? history.summary;
  const pooled = history.continuity === 'pooled' && !branch;
  const timeline = useMemo(() => history.timeline.filter(t => !branch || t.continuities.includes(branch)), [history, branch]);
  const current = step === null ? null : timeline[step];
  const plots = useMemo(() => Object.fromEntries(CHARACTERS.map(c => {
    const reading = c.id === id ? summary : histories[c.id].summary;
    return [c.id, { id: c.id, pos: reading.position, provisional: reading.identity?.provisional,
      arc: c.id === id ? timeline.map(t => t.reading) : [] }];
  })), [id, summary, timeline]);
  function pick(next: string) {
    setSelected(next);
    setVersion('');
    setStep(null);
  }
  function explore() {
    filter(null);
    pick(feature);
    requestAnimationFrame(() => {
      map.current?.focus({ preventScroll: true });
      map.current?.scrollIntoView();
    });
  }
  return <div className="edition">
    {landing && <Portrait key={feature} id={feature} change={next => { setFeature(next); pick(next); filter(null); }} explore={explore} />}
    <section className="atlas" ref={map} tabIndex={-1} aria-label="Moral map">
      <div className="atlas-head">
        <h2>The moral map</h2>
        <p>How far will they go, and who are they doing it for?</p>
        <select aria-label="Filter by world" value={only ?? ''} onChange={e => {
          const world = e.target.value as UniverseId | '';
          filter(world || null);
          pick(CHARACTERS.find(c => !world || c.universe === world)!.id);
        }}>
          <option value="">All worlds ({CHARACTERS.length})</option>
          {Object.entries(UNIVERSES).map(([key, u]) => <option key={key} value={key}>{u.name}</option>)}
        </select>
      </div>
      <div className="atlas-body">
        <div className="atlas-plot">
          <MoralMap profiles={plots} visible={visible} focus={current ? id : null} step={step}
            beacon={id} onPick={pick} compact={compact} edition />
          <p>{current ? 'The portrait follows each decision. Older steps fade as you move through the story.' :
            'Choose a portrait to inspect it. Dashed rings mark identities that may change if a decision is left out.'}</p>
        </div>
        <aside>
          <small>{UNIVERSES[BY_ID[id].universe].name}</small>
          <select className="atlas-name" aria-label="Character" value={id} onChange={e => pick(e.target.value)}>
            {cast.map(c => <option key={c.id} value={c.id}>{c.face}</option>)}
          </select>
          {history.continuity === 'pooled' && <select aria-label="Story version" value={branch}
            onChange={e => { setVersion(e.target.value); setStep(null); }}>
            <option value="">All versions</option>
            {Object.entries(history.byContinuity).map(([key, data]) => <option key={key} value={key} disabled={!data}>{key}{!data && ' (insufficient evidence)'}</option>)}
          </select>}
          <div aria-live="polite">
            <small>Identity {summary.identity?.provisional && ' · provisional'}</small>
            <p>{summary.identity?.label ?? 'Too few choices to tell'}</p>
            <small>Journey</small>
            <p>{pooled ? 'Select a version to trace one story' : summary.journey?.pattern ?? 'Too few choices to tell'}</p>
          </div>
          {!pooled && <label>{current ? current.scene.title : 'Trace decisions'} <span>{step !== null ? (step + 1) + ' / ' + timeline.length : 'Overview'}</span>
            <input type="range" min={0} max={timeline.length} value={step === null ? 0 : step + 1}
              aria-valuetext={current?.scene.title ?? 'Overview'} onChange={e => setStep(e.target.valueAsNumber ? e.target.valueAsNumber - 1 : null)} />
          </label>}
          {current ? <div className="atlas-choice" aria-live="polite"><p>{current.scene.choice}</p>
            <button onClick={() => setStep(null)}>Back to overview</button></div> : <p>{BY_ID[id].intro}</p>}
          <a href={'#/' + id}>Full profile (v2)　↗</a>
        </aside>
      </div>
    </section>
    {landing && <section className="dilemmas">
      <h2>What would you do?</h2>
      <div>{dilemmas.map(item => <Dilemma key={item[0]} item={item} />)}</div>
      <a href="#/quiz" className="paper-button">Take the full test　↗</a>
    </section>}
  </div>;
}
