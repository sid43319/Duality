import { useId, useRef, useState, type CSSProperties } from 'react';
import { BY_ID, CHARACTERS, firstName } from '../data/characters';
import { identityCopy } from '../data/v3/copy';
import { HISTORIES, stepsIn, worldOf } from '../data/v3/histories';
import { faceUrl, signatureScene } from '../lib/art';
import { decision, type Ratings } from '../modelV3';
import { Path } from './Path';

const find = (id: string, title: string) => HISTORIES[id].timeline.find(t => t.scene.title === title)!;
const EXAMPLE = find('hermione', 'Wiping her parents');
const ART = signatureScene('hermione', EXAMPLE.scene.still)!;
const face = (id: string) => ({ '--c': worldOf(id).color }) as CSSProperties;

/** Positions in the ratings row, so each answer can say exactly what it changes. */
const HARM = 0, SELF = 2, KINDNESS = 3, MALICE = 4, NEED = 6, SACRIFICE = 8, RIGHTS = 9;
type Answer = { text: string; set?: Record<number, number> };
/** The first answer to each question is our real reading of the scene. The rest are what-ifs. */
const QUESTIONS: { ask: string; note: string; answers: Answer[] }[] = [
  { ask: 'What did it do to other people?', note: 'Hurting someone counts. So does taking away their say.', answers: [
    { text: 'She rewrote her parents’ minds' },
    { text: 'Nobody was wronged', set: { [HARM]: 0, [RIGHTS]: 0 } },
  ] },
  { ask: 'Who was it for?', note: 'The same act means something else when the reason changes.', answers: [
    { text: 'For them, to keep them alive' },
    { text: 'Mostly for herself', set: { [SELF]: 4, [KINDNESS]: 1 } },
    { text: 'To make them suffer', set: { [MALICE]: 4, [KINDNESS]: 0 } },
  ] },
  { ask: 'Was there another way?', note: 'Real danger lowers the blame. It never removes all of it.', answers: [
    { text: 'Maybe. Nobody could be sure' },
    { text: 'Yes, and it was safer', set: { [NEED]: 0 } },
    { text: 'No, there was nothing else', set: { [NEED]: 4 } },
  ] },
  { ask: 'What did it cost her?', note: 'Try it. The marker stays put, because suffering for a choice does not make it right. Cost matters later, when we ask what kind of person this is.', answers: [
    { text: 'Her parents no longer know her' },
    { text: 'Nothing', set: { [SACRIFICE]: 0 } },
  ] },
];
const COMPARE = [{ id: 'luke', title: 'I am a Jedi' }, { id: 'palpatine', title: 'Order 66' }];
const across = (light: number) => ({ '--at': 100 - light + '%' }) as CSSProperties;

function Weigh() {
  const name = useId();
  const title = useRef<HTMLHeadingElement>(null);
  const [picked, setPicked] = useState(QUESTIONS.map(() => 0));
  const ratings = [...EXAMPLE.ratings] as Ratings;
  picked.forEach((a, q) => Object.entries(QUESTIONS[q].answers[a].set ?? {}).forEach(([i, v]) => { ratings[+i] = v; }));
  const { light } = decision(ratings, EXAMPLE.scene.impact);
  const real = picked.every(a => a === 0);
  const word = light <= 30 ? 'A dark choice' : light >= 65 ? 'A light choice' : 'Somewhere in between';
  return <section className="weigh" aria-labelledby="weigh-title">
    <div className="weigh-head">
      <h2 id="weigh-title" ref={title} tabIndex={-1}>Four questions, asked every time</h2>
      <p>The first answers are how we read this scene. Change one and see what happens.</p>
    </div>
    <div className="scale">
      <div className="scale-bar"><span className="scale-you" style={across(light)}><img src={faceUrl('hermione')} alt="" /></span></div>
      <div className="scale-others">{COMPARE.map(({ id, title }) => <span key={id} style={across(find(id, title).reading.light)}>
        <img src={faceUrl(id)} alt="" /><span>{firstName(BY_ID[id])}<em>, {title}</em></span></span>)}</div>
      <p className="scale-word"><b aria-live="polite">{word}</b>
        {real ? <span>This is where her real choice lands.</span>
          : <button onClick={() => { setPicked(QUESTIONS.map(() => 0)); title.current?.focus({ preventScroll: true }); }}>Back to what she did</button>}</p>
    </div>
    <div className="asks">{QUESTIONS.map((q, i) => <fieldset key={q.ask}>
      <legend>{q.ask}</legend>
      {q.answers.map((a, k) => <label key={a.text}>
        <input type="radio" name={name + i} checked={picked[i] === k} onChange={() => setPicked(p => p.map((v, j) => j === i ? k : v))} />
        <span>{a.text}</span>
      </label>)}
      <p>{q.note}</p>
    </fieldset>)}</div>
  </section>;
}

/** Every choice she makes, pulling on one place. Bigger marks are the moments that define her more. */
function Place() {
  const { timeline, summary: { position } } = HISTORIES.hermione;
  const at = (x: number, y: number) => [6 + x * .88, 90 - y * .8];
  const [cx, cy] = at(position.x, position.y);
  const far = HISTORIES.palpatine.summary.position, [fx, fy] = at(far.x, far.y);
  return <div className="place">
    <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
      {timeline.map(({ scene, reading }) => { const [x, y] = at(reading.x, reading.y); return <line key={scene.title} x1={x} y1={y} x2={cx} y2={cy} />; })}
    </svg>
    <span className="place-low">← Less harm</span><span className="place-high">More harm →</span>
    <span className="place-top">↑ For others</span><span className="place-end">↓ For themselves</span>
    <ul>{timeline.map(({ scene, reading }) => { const [x, y] = at(reading.x, reading.y);
      return <li key={scene.title} className={(x > 60 ? 'left' : '') + (x > 50 ? ' deep' : '')} style={{ left: x + '%', top: y + '%', '--w': 8 + reading.weight * 4 + 'px' } as CSSProperties}>
        <i /><span>{scene.title}</span></li>; })}</ul>
    <img src={faceUrl('hermione')} alt="Hermione Granger, at the middle of her choices" style={{ left: cx + '%', top: cy + '%' }} />
    <div className="far" style={{ left: fx + '%', top: fy + '%' }}><img src={faceUrl('palpatine')} alt="" /><span>Palpatine</span></div>
  </div>;
}

const PEOPLE = ['luke', 'hermione', 'lana', 'palpatine', 'joker'];
const CLOSE = CHARACTERS.filter(c => HISTORIES[c.id].summary.identity.provisional);
const TOTAL = Object.values(HISTORIES).reduce((n, h) => n + h.timeline.filter(t => t.reading.weight).length, 0);

export function Method() {
  return <article className="method-page">
    <header className="claim">
      <h1><span>We judge choices,</span> <span>not people.</span></h1>
      <p>Then we look at what the choices add up to.</p>
    </header>

    <section className="example" aria-labelledby="example-title">
      <img src={ART.src} alt="" style={{ objectPosition: ART.focus }} />
      <div>
        <p className="when">Start with one choice · {BY_ID.hermione.face}</p>
        <h2 id="example-title">{EXAMPLE.scene.title}</h2>
        <p>{EXAMPLE.scene.setup}</p>
        <p><b>{EXAMPLE.scene.choice}</b></p>
      </div>
    </section>

    <Weigh />

    <section className="adds" aria-labelledby="place-title">
      <div className="adds-text">
        <h2 id="place-title">Together, they make a place</h2>
        <p>We do the same for every choice we follow. Someone’s spot on the map is the average of all of them. Bigger marks are defining moments, and they pull harder.</p>
        <p>Hermione almost always acts for other people. How she treats the ones in her way is what moves her.</p>
        <a href="#map">See everyone on the map →</a>
      </div>
      <Place />
    </section>

    <section className="kinds" aria-labelledby="kinds-title">
      <div className="kinds-head">
        <h2 id="kinds-title">Habits make an identity</h2>
        <p>We look at why someone acts at their worst, and what they keep doing. One kind scene cannot excuse a cruel one. How the story ends does not change the answer.</p>
      </div>
      <ul>{PEOPLE.map(id => { const { name, line } = identityCopy(HISTORIES[id].summary, HISTORIES[id].timeline); return <li key={id} style={face(id)}>
        <a href={'#/' + id}><img src={faceUrl(id)} alt="" loading="lazy" /><small>{BY_ID[id].face}</small><b>{name}</b><span>{line}</span></a>
      </li>; })}</ul>
    </section>

    <section className="way" aria-labelledby="way-title">
      <div className="way-head">
        <h2 id="way-title">Order makes a path</h2>
        <p>Put the same choices in story order and you can see whether someone falls, climbs or holds steady. This is Zuko. He falls more than once, then climbs back, and his last choices hold.</p>
      </div>
      <Path steps={stepsIn('zuko', '')} onPick={() => { location.hash = '/zuko'; }} />
    </section>

    <section className="limits" aria-labelledby="limits-title">
      <h2 id="limits-title">What this cannot tell you</h2>
      <dl>
        <div><dt>Whether we are right</dt><dd>The scores are one careful reading by the people who made this site. They are not facts, and nobody voted on them. You are allowed to disagree. The tier names are our own pick too, but the scores can rule one out.</dd></div>
        <div><dt>Who they are off screen</dt><dd>We follow {TOTAL} decisions across {CHARACTERS.length} characters. If a scene is not on someone’s page, it did not count.</dd></div>
        <div><dt>One life from many versions</dt><dd>Most characters draw their place and identity from all their tellings. A path always follows one telling. In X-Men, changing the past creates a second history. Select a timeline to use only its choices everywhere on the site.</dd></div>
        <div><dt>A clean answer every time</dt><dd>Sometimes leaving out a single scene is enough to change the label. When that happens too often, we call it close. Right now that is true of {CLOSE.length} people.
          <span className="close">{CLOSE.map(c => <a key={c.id} href={'#/' + c.id} style={face(c.id)}><img src={faceUrl(c.id)} alt={c.face} title={c.face} loading="lazy" /></a>)}</span></dd></div>
      </dl>
      <details>
        <summary>Show me the formulas</summary>
        <div className="sums">
          <p>Each choice gets ten ratings from 0 to 4, which become 0 to 1 below. It also gets a weight from 1 to 5 for how much it defines the character.</p>
          <dl>
            <div><dt>Harm</dt><dd>100 × (harm or rights taken, whichever is worse)</dd></div>
            <div><dt>Purpose</dt><dd>50 × (1 + care for others − bad motive)</dd></div>
            <div><dt>Bad motive</dt><dd>¾ of the stronger of self-interest and malice, plus ¼ of the weaker</dd></div>
            <div><dt>Blame</dt><dd>Harm × control × awareness × (1 − ¾ × necessity)</dd></div>
            <div><dt>Light</dt><dd>(100 − blame + purpose) ÷ 2</dd></div>
            <div><dt>Place on the map</dt><dd>The weighted average of harm and of purpose</dd></div>
          </dl>
          <p>Wanting something for yourself can soften the credit for a harmless choice. It only counts in full against someone when the choice does avoidable harm, tramples someone’s rights or is meant to hurt. If someone had no control at all, we show the scene but do not count it. A choice is dark when its light is 30 or less.</p>
        </div>
      </details>
    </section>

    <nav className="onward" aria-label="Where next">
      <a href="#map"><span>See where everyone stands</span>The moral map →</a>
      <a href="#/quiz"><span>Answer for yourself</span>Take the test →</a>
    </nav>
  </article>;
}
