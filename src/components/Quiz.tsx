import { useEffect, useMemo, useRef, useState, type CSSProperties } from 'react';
import { BY_ID, CHARACTERS, firstName } from '../data/characters';
import { SCENARIOS, type QuizOption } from '../data/quiz';
import { identityCopy, list } from '../data/v3/copy';
import { HISTORIES, worldOf } from '../data/v3/histories';
import { opening, signatureScene, stillUrl } from '../lib/art';
import { costlyProtection, cruelty, decision, summarize } from '../modelV3';
import { useMedia } from './Atlas';
import { MoralMap } from './MoralMap';

const shuffle = <T,>(items: T[]) => items.map(item => ({ item, at: Math.random() })).sort((a, b) => a.at - b.at).map(({ item }) => item);

/** Every scene with its three options in a fresh order. The canon option uses the character's own ratings. */
const deal = () => SCENARIOS.map(({ id, moment, you, canon, alts, art }) => {
  const step = HISTORIES[id].timeline.find(t => t.scene.title === moment);
  if (!step) throw new Error(`Quiz scene not found: ${id}, ${moment}`);
  const options: (QuizOption & { canon?: boolean })[] = shuffle([{ ...canon, ratings: step.ratings, canon: true }, ...alts]);
  const [before, after] = art ?? [step.scene.still, step.scene.still];
  return { id, you, scene: step.scene, options, before, after };
});
type Round = ReturnType<typeof deal>[number];

/** The v3 identities, said to you. */
const YOU: Record<string, string> = {
  'deliberate cruelty': 'When you did harm, you meant it. The suffering was part of the point.',
  'protective aims, harmful means': 'You act to protect people, and other people pay for the way you do it.',
  'instrumental harm': 'You will hurt people when it is useful. It is rarely personal.',
  'harm driven by self-interest': 'Most of your harm came from something you wanted, or could not bear to lose.',
  'mixed motives behind harm': 'You did serious harm, and no single motive explains it.',
  'self-sacrifice and cruelty': 'You give up a great deal for others, and at least once you meant to hurt someone.',
  'torn between self-interest and care': 'What you want for yourself keeps pulling against the people you care about.',
  'self-sacrificing protector': 'Again and again you protect other people, and take the cost on yourself.',
  'protective': 'You look after other people, and rarely hurt anyone to do it.',
  'compassion alongside serious harm': 'Real kindness and real harm sit side by side in your answers.',
  'inclined to protect': 'You lean toward helping others, with exceptions that matter.',
  'self-interested': 'Most of your choices were about you.',
  'mixed motives': 'Your choices pull in different directions. No single motive runs through them.',
};
const TRAIT: Record<string, string> = {
  'repeatedly overrides others’ rights': 'you repeatedly override other people’s rights',
  'accepts personal sacrifice': 'you accept personal sacrifice',
  'often protects without force': 'you often protect without force',
};

function judge(rounds: Round[], picks: number[]) {
  const chosen = rounds.map((round, i) => {
    const option = round.options[picks[i]];
    return { ...round, option, reading: decision(option.ratings, round.scene.impact) };
  });
  // The scenes belong to unrelated people, so they never form a journey.
  const read = (rows: typeof chosen) => summarize(rows.map(r => r.reading), 'pooled')!;
  const summary = read(chosen);
  const identity = summary.identity!;
  // A choice shaped the result if leaving it out would move you, or change the words.
  const ranked = chosen.map((c, i) => {
    const without = read(chosen.filter((_, j) => j !== i));
    const moved = Math.hypot(without.position.x - summary.position.x, without.position.y - summary.position.y);
    return { ...c, moved: moved + (without.identity?.label !== identity.label ? 10 : 0) };
  }).sort((a, b) => b.moved - a.moved);
  // Duplicated evidence can make every example of a trait look dispensable
  // when removed individually. Show both sides of this specific reading.
  const examples = identity.label === 'self-sacrifice and cruelty'
    ? [...ranked.filter(c => costlyProtection(c.reading)).slice(0, 2),
       ...ranked.filter(c => cruelty(c.reading)).slice(0, 1)]
    : [];
  const shaped = [...new Set([...examples, ...ranked])].slice(0, 3);
  const vector = (s: typeof summary) => [s.position.x, s.position.y, s.malice, s.selfInterest, s.sacrifice];
  const mine = vector(summary);
  const closest = CHARACTERS.map(({ id }) => {
    const other = HISTORIES[id].summary;
    return { id, gap: Math.hypot(...vector(other).map((v, i) => v - mine[i])) - (other.identity.label === identity.label ? 12 : 0) };
  }).sort((a, b) => a.gap - b.gap)[0].id;
  const shared = chosen.find(c => c.id === closest && c.option.canon);
  const name = firstName(BY_ID[closest]);
  const why = shared ? `In “${shared.scene.title}” you made the choice ${name} made: ${shared.option.text}`
    : HISTORIES[closest].summary.identity.label === identity.label ? `${name}’s choices follow the same pattern: ${identity.label}.`
    : `Overall, you and ${name} land close together on harm and motive, though the pattern is different.`;
  return { summary, identity, shaped, closest, why };
}

/** Twelve tall slivers of the people you are about to stand in for. */
function Intro({ begin }: { begin: () => void }) {
  return <section className="quiz-intro">
    <div className="quiz-slivers" aria-hidden="true">
      {SCENARIOS.map(({ id }, i) => {
        const { src, focus } = opening(id)[i % 2];
        return <span key={id}><img src={src} alt="" style={{ objectPosition: focus }} /></span>;
      })}
    </div>
    <div>
      <h1>Which split soul are you?</h1>
      <p>{SCENARIOS.length} scenes, three ways out of each. Choose what you’d do, then see what they did. Your result reflects how we read those choices, including the motives described.</p>
      <button className="quiz-go" onClick={begin} autoFocus>Begin</button>
    </div>
  </section>;
}

function Scene({ round, pick, last, choose, next }: {
  round: Round; pick: number | undefined; last: boolean; choose: (k: number | undefined) => void; next: () => void;
}) {
  const { id, you, scene, options, before, after } = round;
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
      <p>You are {BY_ID[id].face}</p>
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
  const { summary, identity, shaped, closest, why } = useMemo(() => judge(rounds, picks), [rounds, picks]);
  const compact = useMedia('(max-width: 700px)');
  const [copied, setCopied] = useState('');
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => heading.current?.focus({ preventScroll: true }), []);
  const twin = BY_ID[closest];
  const traits = identity.traits.map(t => TRAIT[t]).filter(Boolean);
  async function copy() {
    const text = `Duality calls me: ${identity.label}. Closest soul: ${twin.face}. ${location.origin}${location.pathname}#/quiz`;
    try { await navigator.clipboard.writeText(text); setCopied('Copied'); } catch { setCopied('Copying is blocked in this browser'); }
  }
  return <>
    <section className="quiz-identity">
      <p>The pattern in your answers</p>
      <h1 ref={heading} tabIndex={-1}>{identity.label}</h1>
      <p className="quiz-ask">{YOU[identity.label]}</p>
      <p>Read from {rounds.length} choices.{traits.length > 0 && ` Across them, ${list(traits)}.`}
        {identity.provisional && ' This is a close call. Leaving out one answer can change the result.'} <a href="#method">How we read a character</a></p>
    </section>
    <section className="quiz-shaped">
      <h2>Three choices behind your result</h2>
      <ol>{shaped.map(({ id, after, option }) => <li key={id}>
        <img src={stillUrl(id, after)!} alt="" loading="lazy" />
        <p>As {BY_ID[id].face}</p>
        <h3>{option.text}</h3>
        <p>{option.cost}</p>
      </li>)}</ol>
    </section>
    <section className="quiz-place">
      <h2>Where you stand</h2>
      <p>Your place among all {CHARACTERS.length}, with your closest match marked.</p>
      <MoralMap ids={ALL} selected={closest} compact={compact} you={summary.position} onPick={id => { location.hash = '/' + id; }} />
    </section>
    <section className="quiz-twin">
      <a href={'#/' + closest} aria-label={`Read ${twin.face}’s story`}>
        {opening(closest).map(({ src, focus }) => <img key={src} src={src} alt="" loading="lazy" style={{ objectPosition: focus }} />)}
      </a>
      <div>
        <p>Your closest match, from {worldOf(closest).name}</p>
        <h2>{twin.face}</h2>
        <p className="quiz-ask">{why}</p>
        <p>{HISTORIES[closest].summary.identity.label === identity.label ? twin.intro : `Their own identity: ${identityCopy(HISTORIES[closest].summary, HISTORIES[closest].timeline).name}. ${twin.intro}`}</p>
        <div className="quiz-row">
          <a className="quiz-go" href={'#/' + closest}>Read {firstName(twin)}’s story →</a>
          <button className="quiz-link" onClick={restart}>Take it again</button>
          <button className="quiz-link" onClick={copy}>Copy my result</button>
          <span role="status">{copied}</span>
        </div>
      </div>
    </section>
  </>;
}

export function Quiz() {
  const [rounds, setRounds] = useState(deal);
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
    {at < 0 && <Intro begin={() => go(0)} />}
    {playing && <Scene key={rounds[at].id} round={rounds[at]} pick={picks[at]} last={at + 1 === total} choose={choose} next={() => go(at + 1)} />}
    {at >= total && <Result rounds={rounds} picks={picks as number[]} restart={() => { setRounds(deal()); setPicks([]); go(-1); }} />}
  </main>;
}
