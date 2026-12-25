import { useEffect, useMemo, useRef, useState, type CSSProperties } from 'react';
import { BY_ID, CHARACTERS, firstName } from '../data/characters';
import { ACTS, SCENARIOS } from '../data/quiz';
import { HOOK, ROLES, ROLE_OF, type Role } from '../data/roles';
import { worldOf } from '../data/v3/histories';
import { faceUrl, opening, signatureScene, stillUrl } from '../lib/art';
import { deal, judge, type Habit, type Round } from '../lib/quiz';
import { useMedia } from './Atlas';
import { SplitArt } from './Dossier';
import { MoralMap } from './MoralMap';

/** What each result says about you. */
const YOU: Record<Role, string> = {
  pure: 'You almost never hurt anyone, even when it would have been easy.',
  hero: 'You mostly do right by people, and you accept that it costs you something.',
  redeemed: 'You started out harsh. When lives were at stake, you turned out kind.',
  antihero: 'You want to help people, and you will hurt somebody to do it.',
  grey: 'Some of your choices were kind and some were ruthless. It is hard to guess the next one.',
  fallen: 'You were kind when it was easy. When everything was at stake, you stopped.',
  villain: 'When somebody was in your way, they usually paid for it.',
  monster: 'You took the cruelest way out nearly every time.',
};
/** In the order of the profile in lib/quiz.ts: what it means to be high or low on each, for two people. */
const SHARED: [high: string, low: string][] = [
  ['you both go further than most', 'you both do less damage than most'],
  ['you both put other people first', 'you both look after yourselves first'],
  ['you both sometimes want it to hurt', 'neither of you does it out of spite'],
  ['you both want something for yourselves', 'neither of you asks for much'],
  ['you both pay the price yourselves', 'you both avoid paying the price yourselves'],
  ['you both hurt people in order to help others', 'neither of you likes hurting one person to help another'],
];
const ROW: Record<Role, string> = {
  pure: 'the other good ones', hero: 'the other heroes', redeemed: 'the others who changed', antihero: 'the other antiheroes',
  grey: 'the others in the grey', fallen: 'the others who fell', villain: 'the other villains', monster: 'the other monsters',
};
const kindness = (k: number) => k >= .85 ? 'Kind nearly every time' : k >= .6 ? 'Mostly kind' : k > .4 ? 'Mixed' : k > .15 ? 'Mostly harsh' : 'Harsh nearly every time';
const HABITS: [Habit, string][] = [
  ['hurtToHelp', 'Hurt someone to help others'],
  ['hurtForSelf', 'Hurt someone for yourself, or out of anger'],
  ['paid', 'Paid the price yourself'],
];
const BASIS: [string, string, string][] = [
  ['Two kinds of good', 'Being ready to hurt one person to save many is separate from caring about strangers. So we count them separately.', 'https://pubmed.ncbi.nlm.nih.gov/29265854/'],
  ['Not only trolley problems', 'If the rule and the best outcome always clash, nobody can tell why you chose. So sometimes here the cruel answer helps nobody.', 'https://eprints.soton.ac.uk/473523'],
  ['Saying is not doing', 'People act differently when it is real. More detail brings answers closer to what they would do, but this is still a game.', 'https://www.mrc-cbu.cam.ac.uk/blog/2012/03/what-we-say-and-what-we-do/'],
];

const SEEN = 'duality-quiz-seen';
/** A new play avoids the scenes from the last one. Storage can be switched off, and the quiz works without it. */
function fresh() {
  let last: string[] = [];
  try { last = JSON.parse(localStorage.getItem(SEEN) ?? '[]'); } catch { /* no storage */ }
  return deal(Array.isArray(last) ? last : []);
}
function remember(rounds: Round[]) {
  try { localStorage.setItem(SEEN, JSON.stringify(rounds.map(r => r.id))); } catch { /* no storage */ }
}

/** Six of the people you might stand in for. */
const FACES = ['anakin', 'katara', 'lelouch', 'draco', 'mystique', 'zuko'];
function Intro({ begin }: { begin: () => void }) {
  return <section className="quiz-intro">
    <div className="quiz-faces" aria-hidden="true">
      {FACES.map(id => <div className="dos-art" key={id}><SplitArt halves={opening(id)} /></div>)}
    </div>
    <div>
      <h1>Hero or monster?</h1>
      <p>Fifteen scenes, drawn from {SCENARIOS.length}. They start small and end with lives at stake. Pick what you would do, not what you should do.</p>
      <button className="quiz-go" onClick={begin} autoFocus>Begin</button>
    </div>
  </section>;
}

function Scene({ round, pick, last, choose, next }: {
  round: Round; pick: number | undefined; last: boolean; choose: (k: number | undefined) => void; next: () => void;
}) {
  const { id, act, you, scene, options, before, after } = round;
  const heading = useRef<HTMLHeadingElement>(null);
  const result = useRef<HTMLDivElement>(null);
  const said = pick === undefined ? null : options[pick];
  const still = said ? after : before;
  const big = signatureScene(id, still);
  const name = firstName(BY_ID[id]);
  const answered = said !== null;
  useEffect(() => {
    if (answered) result.current?.focus({ preventScroll: true }); else heading.current?.focus({ preventScroll: true });
    if (answered) result.current?.scrollIntoView({ block: 'nearest' });
  }, [answered]);
  // A picture never grows past 1.5 times its own size. On wide screens a smaller one fades into the dark.
  const [size, setSize] = useState({ w: big?.w ?? 960, h: big?.h ?? 540 });
  return <section className="quiz-scene" style={{ '--w': size.w * 1.5 + 'px', '--h': size.h * 1.5 + 'px' } as CSSProperties}>
    <img key={still} src={big?.src ?? stillUrl(id, still)!} alt="" style={{ objectPosition: big?.focus }}
      onLoad={e => setSize({ w: e.currentTarget.naturalWidth, h: e.currentTarget.naturalHeight })} />
    <div className="quiz-copy">
      <p>{ACTS[act].name}<span>You are {BY_ID[id].face}</span></p>
      {/* The question often gives the answer away, so it waits until you have chosen. */}
      <h1 ref={heading} tabIndex={-1} className={said ? undefined : 'quiz-you'}>{said ? scene.q : you}</h1>
      {said ? <div className="quiz-result" ref={result} tabIndex={-1}>
        <div>
          <small>You said</small>
          <b>{said.text}</b>
          <p>{said.cost}</p>
        </div>
        <div>
          <small>What {name} did</small>
          <b>{said.canon ? 'The same.' : options.find(o => o.canon)!.text}</b>
          <p>{scene.choice}</p>
        </div>
        <div className="quiz-row">
          <button className="quiz-go" onClick={next}>{last ? 'See what it says about you' : 'Next scene'} →</button>
          <button className="quiz-link" onClick={() => choose(undefined)}>Change my answer</button>
        </div>
      </div> : <ol className="quiz-options">
        {options.map((o, k) => <li key={o.text}><button onClick={() => choose(k)}><i>{k + 1}</i>{o.text}</button></li>)}
      </ol>}
    </div>
  </section>;
}

const ALL = CHARACTERS.map(c => c.id);

function Result({ rounds, picks, restart }: { rounds: Round[]; picks: number[]; restart: () => void }) {
  const { role, close, chosen, place, shaped, kind, habits, shared, opposite } = useMemo(() => judge(rounds, picks), [rounds, picks]);
  const compact = useMedia('(max-width: 700px)');
  const [copied, setCopied] = useState('');
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => heading.current?.focus({ preventScroll: true }), []);
  const twin = BY_ID[close[0]], name = firstName(twin);
  const same = chosen.filter(c => c.option.canon);
  const scene = same.find(c => c.id === twin.id);
  const why = scene ? `You did what ${name} did: ${scene.option.text}`
    : shared ? `Next to ${ROW[role]}, ${SHARED[shared.k][shared.high ? 0 : 1]}.`
    : HOOK[twin.id];
  const article = { antihero: ' an', hero: ' a', fallen: ' a', villain: ' a', monster: ' a' }[role as string] ?? '';
  async function copy() {
    const text = `Duality says I am${article} ${ROLES[role].one.toLowerCase()}, closest to ${twin.face}. ${location.origin}${location.pathname}#/quiz`;
    try { await navigator.clipboard.writeText(text); setCopied('Copied'); } catch { setCopied('Copying is blocked in this browser'); }
  }
  return <>
    <section className="quiz-you-are" data-role={role}>
      <a className="dos-art" href={'#/' + twin.id} aria-label={`Read ${twin.face}’s story`}><SplitArt halves={opening(twin.id)} /></a>
      <div>
        <p>You are{article}</p>
        <h1 ref={heading} tabIndex={-1}><span>{ROLES[role].one}</span></h1>
        <p className="quiz-ask">{YOU[role]}</p>
        <h2>Closest to <a href={'#/' + twin.id}>{twin.face}</a></h2>
        <p>{why}</p>
        <div className="quiz-row">
          <button className="quiz-go" onClick={copy}>Copy my result</button>
          <button className="quiz-link" onClick={restart}>Play again with new scenes</button>
          <span role="status">{copied}</span>
        </div>
      </div>
    </section>

    <section className="quiz-acts" aria-labelledby="acts-title">
      <h2 id="acts-title">Did you change?</h2>
      <p className="quiz-key"><i className="good" />Kind <i />In between <i className="bad" />Harsh</p>
      <ol>{ACTS.map((act, a) => <li key={act.name}>
        <h3>{act.name}</h3>
        <p>{kindness(kind[a])}</p>
        <ul>{chosen.filter(c => c.act === a).map(({ id, after, option }) =>
          <li key={id} className={option.kind >= .67 ? 'good' : option.kind <= .33 ? 'bad' : ''}>
            <img src={stillUrl(id, after)!} alt="" loading="lazy" /><span>{option.text}</span>
          </li>)}</ul>
      </li>)}</ol>
    </section>

    <section className="quiz-habits" aria-labelledby="habits-title">
      <h2 id="habits-title">When you had the chance</h2>
      <dl>
        {HABITS.map(([h, text]) => <div key={h}><dt>{text}</dt><dd>{habits[h].did}<small> of {habits[h].chances}</small></dd></div>)}
        <div><dt>Did the same as the character</dt><dd>{same.length}<small> of {chosen.length}</small></dd></div>
      </dl>
    </section>

    <section className="quiz-shaped">
      <h2>The three choices that decided it</h2>
      <ol>{shaped.map(({ id, after, option }) => <li key={id}>
        <img src={stillUrl(id, after)!} alt="" loading="lazy" />
        <p>As {BY_ID[id].face}</p>
        <h3>{option.text}</h3>
        <p>{option.cost}</p>
      </li>)}</ol>
    </section>

    <section className="quiz-near" aria-label="Other characters">
      {[...close.slice(1, 3).map(id => ['Also close', id]), ['Your opposite', opposite]].map(([label, id]) => <a key={label + id} href={'#/' + id}>
        <img src={faceUrl(id)} alt="" loading="lazy" />
        <span><small>{label}, from {worldOf(id).name}</small><b>{BY_ID[id].face}</b><i data-role={ROLE_OF[id]}>{ROLES[ROLE_OF[id]].one}</i></span>
      </a>)}
    </section>

    <section className="quiz-place">
      <h2>Where you stand</h2>
      <p>You among all {CHARACTERS.length}, with your closest match marked.</p>
      <MoralMap ids={ALL} selected={twin.id} compact={compact} you={place} onPick={id => { location.hash = '/' + id; }} />
    </section>

    <section className="quiz-basis" aria-labelledby="basis-title">
      <h2 id="basis-title">What the test borrows from research</h2>
      <dl>{BASIS.map(([title, text, url]) => <div key={title}><dt>{title}</dt><dd>{text} <a href={url} target="_blank" rel="noreferrer">The study</a></dd></div>)}</dl>
      <p>It borrows ideas from real studies, but it is not one of them. Nobody has tested it on real people, so take the result as fun.</p>
    </section>
  </>;
}

export function Quiz() {
  const [rounds, setRounds] = useState(fresh);
  /** -1 is the introduction, and one past the last scene is the result. */
  const [at, setAt] = useState(-1);
  const [picks, setPicks] = useState<(number | undefined)[]>([]);
  const total = rounds.length;
  const go = (to: number) => { setAt(to); scrollTo({ top: 0, behavior: 'instant' }); };
  const choose = (k: number | undefined) => setPicks(p => rounds.map((_, i) => i === at ? k : p[i]));
  const playing = at >= 0 && at < total;

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!playing || e.metaKey || e.ctrlKey || e.altKey || e.repeat) return;
      const k = Number(e.key) - 1;
      if (picks[at] === undefined && rounds[at].options[k]) choose(k);
      // Enter on a focused button or link already does what it says.
      if (e.key === 'Enter' && picks[at] !== undefined && !(e.target as Element).closest('a, button')) { e.preventDefault(); go(at + 1); }
    };
    addEventListener('keydown', onKey);
    return () => removeEventListener('keydown', onKey);
  });

  return <main className="quiz">
    <header className="quiz-top">
      <a className="brand" href="#/" aria-label="Duality home"><span>DUAL</span><span>ITY</span></a>
      {playing && <>
        <button className="quiz-link" onClick={() => go(at - 1)}>← Back</button>
        <span>Scene {at + 1} of {total}</span>
      </>}
      <a href="#/">Exit</a>
      {playing && <i style={{ width: (at / total) * 100 + '%' }} />}
    </header>
    {at < 0 && <Intro begin={() => { remember(rounds); go(0); }} />}
    {playing && <Scene key={rounds[at].id} round={rounds[at]} pick={picks[at]} last={at + 1 === total} choose={choose} next={() => go(at + 1)} />}
    {at >= total && <Result rounds={rounds} picks={picks as number[]} restart={() => { setRounds(fresh()); setPicks([]); go(-1); }} />}
  </main>;
}
