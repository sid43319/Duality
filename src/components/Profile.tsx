import { useMemo, useState, type CSSProperties } from 'react';
import { BY_ID, CHARACTERS, firstName } from '../data/characters';
import { identityCopy, journeyCopy, list, telling } from '../data/v3/copy';
import { HISTORIES, kindred, mainTelling, stepsIn, tellings, worldOf, xTimeline, type Step } from '../data/v3/histories';
import { REVISED, VERDICTS } from '../data/v3/verdicts';
import { WEBS } from '../data/webs';
import { artPending, faceUrl, opening, signatureScene, stillUrl } from '../lib/art';
import { Path } from './Path';

const anchor = (t: Step) => 'scene-' + t.scene.title.toLowerCase().replace(/[^a-z0-9]+/g, '-');
const goTo = (t: Step) => {
  const el = document.getElementById(anchor(t));
  el?.scrollIntoView({ block: 'center' });
  el?.focus({ preventScroll: true });
};

function Opening({ id }: { id: string }) {
  const c = BY_ID[id];
  const halves = opening(id);
  return <header className={'open' + (halves[0].focus ? ' scenes' : '') + (artPending(id) ? ' pending' : '')}>
    <div className="open-art" aria-hidden="true">
      {halves.map(({ src, focus }, i) => <div key={i}><img src={src} alt="" style={{ objectPosition: focus }} /></div>)}
    </div>
    <a className="open-world" href={`#/world/${c.universe}`}>{worldOf(id).name}</a>
    <div className="open-copy">
      <h1>{c.face}</h1>
      <p className="open-mask">{c.mask}{artPending(id) && ' · Artwork pending'}</p>
      <p className="ask">{c.question}</p>
    </div>
  </header>;
}

function Decision({ id, step }: { id: string; step: Step }) {
  const { scene } = step;
  const big = signatureScene(id, scene.still);
  const small = stillUrl(id, scene.still);
  // Wide, sharp stills run edge to edge, tall ones fill their half, and small originals stay small.
  const kind = !big ? 'small' : big.w < 700 ? 'small key' : big.w / big.h >= 1.6 && big.w >= 960 ? 'wide' : 'half';
  const from = scene.source && !scene.when.includes(scene.source) && scene.source;
  // 'Goblet of Fire' + 'Goblet of Fire (book)' says the same thing twice.
  const when = !from ? scene.when : from.startsWith(scene.when) ? from : `${scene.when} · ${from}`;
  return <article id={anchor(step)} tabIndex={-1} className={`act ${kind}${small ? '' : ' bare'}`}
    style={big ? { '--focus': big.focus, '--w': big.w + 'px', '--ar': big.w / big.h } as CSSProperties : undefined}>
    {(big || small) && <figure><img loading="lazy" src={big?.src ?? small!} alt="" /></figure>}
    <div className="act-text">
      <p className="when">{when}</p>
      <h3>{scene.title}</h3>
      <p>{scene.setup}</p>
      <p className="did">{scene.choice}</p>
      {!step.reading.weight && <p>This event is shown for context. It carries no weight in the placement or path.</p>}
      {big && <p className="ask">{scene.q}</p>}
    </div>
    {!small && !big && <p className="ask">{scene.q}</p>}
  </article>;
}

/** Runs of decisions made by the same self share one background. */
function bands(steps: Step[]) {
  const out: { side: 'face' | 'mask'; context: boolean; steps: Step[] }[] = [];
  for (const step of steps) {
    const last = out[out.length - 1];
    const context = !step.reading.weight;
    if (last?.side === step.scene.side && last.context === context) last.steps.push(step);
    else out.push({ side: step.scene.side, context, steps: [step] });
  }
  return out;
}

function Story({ id, steps }: { id: string; steps: Step[] }) {
  return <>{bands(steps).map(({ side, steps, context }) =>
    <section key={steps[0].scene.title} className={'band ' + side}>
      <h2 className="band-side"><span>{context ? 'Beyond their control' : side === 'face' ? 'The self they show' : 'The self they hide'}</span></h2>
      {steps.map(step => <Decision key={step.scene.title} id={id} step={step} />)}
    </section>)}</>;
}

function Contradiction({ id, steps }: { id: string; steps: Step[] }) {
  const ranked = steps.filter(t => t.reading.weight > 0).sort((a, b) => b.reading.light - a.reading.light);
  if (ranked.length < 2) return null;
  const best = ranked[0], worst = ranked[ranked.length - 1];
  const apart = best.reading.light - worst.reading.light;
  return <section className="contra" aria-labelledby="contra-title">
    <h2 id="contra-title">{apart >= 50 ? 'The same person did both' : apart >= 30 ? 'Their best and their worst' : 'Barely a contradiction'}</h2>
    <div>
      {[best, worst].map((t, i) => {
        const still = stillUrl(id, t.scene.still);
        return <button key={i} className={i ? 'dark' : 'light'} onClick={() => goTo(t)}>
          {still ? <img loading="lazy" src={still} alt="" /> : <em>{t.scene.choice}</em>}
          <span>{i ? (t.reading.light > 50 ? 'As dark as they get' : 'At their darkest')
            : t.reading.light < 50 ? 'As light as they get' : 'At their lightest'}</span>
          <b>{t.scene.title}</b>
        </button>;
      })}
    </div>
  </section>;
}

function Related({ id }: { id: string }) {
  const c = BY_ID[id];
  const ties = WEBS[c.universe].ties.filter(t => t.a === id || t.b === id);
  const known = ties.filter((t, i) => ties.findIndex(o => (o.a === id ? o.b : o.a) === (t.a === id ? t.b : t.a)) === i).slice(0, 4);
  const alike = kindred(id, 3);
  const mates = CHARACTERS.filter(o => o.universe === c.universe);
  const next = mates[(mates.findIndex(o => o.id === id) + 1) % mates.length];
  const Card = ({ who, line }: { who: string; line: string }) => <a href={'#/' + who}>
    <img loading="lazy" src={faceUrl(who)} alt="" /><b>{BY_ID[who].face}</b><span>{line}</span></a>;
  return <section className="kin">
    {known.length > 0 && <div>
      <h2>In their story</h2>
      <p>The people {firstName(c)} hurt, helped or changed.</p>
      <div className="kin-row">{known.map(t => <Card key={t.a + t.b + t.kind} who={t.a === id ? t.b : t.a}
        line={`${firstName(BY_ID[t.a])} ${t.label}`} />)}</div>
    </div>}
    <div>
      <h2>Kindred souls</h2>
      <p>The people from other worlds whose choices look most like {firstName(c)}’s.</p>
      <div className="kin-row">{alike.map(k => <Card key={k} who={k} line={worldOf(k).name} />)}</div>
    </div>
    <a className="next" href={'#/' + next.id}><span>Next in {worldOf(id).name}</span>{next.face}</a>
  </section>;
}

/** Both endings of the Telltale games belong to one chapter. */
const chapterOf = (key: string) => key.startsWith('Telltale') ? 'Telltale' : key;

export function Profile({ id }: { id: string }) {
  const c = BY_ID[id];
  const history = HISTORIES[id];
  const versions = tellings(id);
  const [version, setVersion] = useState('');
  const steps = useMemo(() => stepsIn(id, version), [id, version]);
  const { summary } = history;
  const { identity } = summary;
  const wording = identityCopy(summary, history.timeline);
  // A path needs one continuous story, so tellings are never joined into one line.
  const traced = version || mainTelling(id);
  const journey = traced || !versions.length ? (history.byContinuity[traced] ?? summary).journey : null;
  const choices = stepsIn(id, traced).filter(t => t.reading.weight);
  const path = journey && journeyCopy(journey.pattern, choices);
  // Tellings that share no scenes read as separate chapters. Books and films share theirs.
  const own = history.timeline.map(t => [...new Set(t.continuities.map(chapterOf))]);
  const chapters = !version && versions.length && own.every(o => o.length === 1)
    ? [...new Set(own.flat())].map(v => ({ v, steps: history.timeline.filter((_, i) => own[i][0] === v) }))
    : [{ v: '', steps }];

  return <main className="profile">
    <Opening id={id} />
    <section className="before">
      <p>{c.intro}</p>
      <p className="wound">{c.wound}</p>
      {versions.length > 1 && <div className="versions" role="group" aria-label="Which telling to read">
        {['', ...versions].map(v => <button key={v} aria-pressed={version === v} onClick={() => setVersion(v)}>
          {v ? telling(v) : 'Every telling'}</button>)}
      </div>}
      {versions.length > 1 && <p className="versions-count" role="status">
        {version ? `${telling(version)}: ` : 'All tellings: '}{steps.length} {steps.length === 1 ? 'decision' : 'decisions'}</p>}
    </section>

    {chapters.map(({ v, steps }) => <div className="story" key={v}>
      {v && <h2 className="chapter">{telling(v)}</h2>}
      <Story id={id} steps={steps} />
    </div>)}

    <div className="turn">
      <p>That is what {firstName(c)} did.</p>
      <h2>What does it add up to?</h2>
    </div>

    {steps.length > 1 && <Contradiction id={id} steps={steps} />}

    <section className="journey" aria-labelledby="journey-title">
      <div className="journey-head">
        <h2 id="journey-title">{path ? path.name : 'Too short to trace'}</h2>
        <p>{path ? path.line : 'This telling shows fewer than three choices, so there is no path to draw.'}
          {traced && !version && ` This is the path in one telling: ${telling(traced)}.`}</p>
      </div>
      {journey && <Path steps={choices} onPick={goTo} />}
    </section>

    <section className="identity" aria-labelledby="identity-title">
      <p>Moral identity</p>
      <h2 id="identity-title">{wording.name}</h2>
      <p className="ask">{wording.line}</p>
      <p className="basis">Read from {history.timeline.filter(t => t.reading.weight).length} decisions{versions.length > 1 && ` across ${versions.length} tellings`}.
        {identity.traits.length > 0 && ` Across them, ${firstName(c)} ${list(identity.traits)}.`}
        {identity.provisional && ' This is a close call. Leave out one or two of these decisions and the label could change.'}
        {' '}<a href="#method">How we read a character</a></p>
    </section>

    <section className="verdict" aria-labelledby="verdict-title">
      <h2 id="verdict-title">The verdict</h2>
      <p>{xTimeline === 'revised' && BY_ID[id].universe === 'xmen' ? REVISED[id] : VERDICTS[id]}</p>
    </section>

    <Related id={id} />
  </main>;
}
