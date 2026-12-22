import { useMemo, useState, type CSSProperties } from 'react';
import { BY_ID, CHARACTERS } from '../data/characters';
import { HISTORIES, worldOf, type Step, type Summary } from '../data/v3/histories';
import { faceUrl, signatureScene, stillUrl } from '../lib/art';
import { TimelineNav } from './TimelineNav';

type Reading = Step['reading'];
type Board = {
  key: string; question: string; note: string;
  value: (s: Summary) => number;
  /** How strongly one decision answers the question. The strongest is shown as the reason. */
  proof: (r: Reading) => number;
  /** Lowest value for the first three groups. Everyone else falls in the last. */
  cuts: [number, number, number];
  groups: [string, string, string, string];
  /** True when the top of the list is the dark end. */
  dark: boolean;
};

const BOARDS: Board[] = [
  { key: 'far', question: 'Who goes the furthest?', note: 'How much harm their choices do to other people, or to other people’s rights.',
    value: s => s.position.x, proof: r => r.culpability, cuts: [75, 50, 25], dark: true,
    groups: ['Almost anything', 'Very far', 'Some way', 'Barely at all'] },
  { key: 'others', question: 'Who does it for others?', note: 'Whether they act for other people or for themselves.',
    value: s => s.position.y, proof: r => r.y, cuts: [75, 60, 40], dark: false,
    groups: ['For other people', 'Mostly for others', 'Pulled both ways', 'For themselves'] },
  { key: 'gives', question: 'Who gives up the most?', note: 'What their choices cost them, by their own decision.',
    value: s => s.sacrifice, proof: r => r.sacrifice * (r.benevolence >= 50 ? 1 : .5), cuts: [60, 45, 25], dark: false,
    groups: ['Nearly everything', 'A great deal', 'Something', 'Very little'] },
  { key: 'means', question: 'Who means to hurt people?', note: 'How much causing pain is part of the point, across all their choices.',
    value: s => s.malice, proof: r => r.malice + r.culpability / 10, cuts: [45, 20, .5], dark: true,
    groups: ['They mean it', 'Sometimes', 'At their very worst', 'Never'] },
  { key: 'divided', question: 'Who is most divided?', note: 'The distance between their lightest choice and their darkest.',
    value: s => s.range, proof: r => 100 - r.light, cuts: [80, 60, 30], dark: true,
    groups: ['Two different people', 'Deeply divided', 'Some of each', 'The same all through'] },
  { key: 'price', question: 'Who hurts people to protect people?', note: 'How much of their story is serious harm, or overriding someone, done with a real wish to help.',
    value: s => s.harmfulProtection, proof: r => r.x >= 75 && r.benevolence >= 75 ? r.x + r.benevolence : 0, cuts: [40, 15, .5], dark: true,
    groups: ['A large part of their story', 'Some of their story', 'A small part', 'Never'] },
];

const still = (id: string, n?: number) => signatureScene(id, n)?.src ?? stillUrl(id, n);

/** The titles of the lightest and darkest decisions, including the few without a picture. */
function extremes(id: string) {
  const sorted = HISTORIES[id].timeline.filter(t => t.reading.weight).sort((a, b) => b.reading.light - a.reading.light);
  return [sorted[0], sorted[sorted.length - 1]].map(t => t.scene.title);
}

/** The decision that best answers the question, preferring the ones that matter most in the story. */
function reason(id: string, board: Board) {
  const best = (score: (r: Reading) => number) => {
    const rate = ({ reading, scene }: Step) => score(reading) + reading.weight + (signatureScene(id, scene.still) ? 3 : 0);
    return HISTORIES[id].timeline.filter(t => t.scene.still && t.reading.weight).reduce((a, b) => rate(b) > rate(a) ? b : a);
  };
  const main = best(board.proof);
  return board.key === 'divided' ? [best(r => r.light), main] : [main];
}

function Leader({ id, rank, board }: { id: string; rank: number; board: Board }) {
  const why = reason(id, board);
  const [lightest, darkest] = extremes(id);
  return <a className={'leader r' + rank} href={'#/' + id}>
    <span className={'leader-art' + (why.length > 1 ? ' two' : '')}>
      {why.map(({ scene }) => <img key={scene.title} src={still(id, scene.still) ?? faceUrl(id)} alt=""
        style={{ objectPosition: signatureScene(id, scene.still)?.focus }} />)}
    </span>
    <span className="leader-text">
      <i>{rank}</i>
      <b>{BY_ID[id].face}</b>
      {why.length > 1 ? <span>From “{lightest}” to “{darkest}”.</span> : <span><strong>{why[0].scene.title}.</strong> {why[0].scene.choice}</span>}
    </span>
  </a>;
}

export function Rankings() {
  const [key, setKey] = useState(() => {
    const selected = new URLSearchParams(location.search).get('board');
    return BOARDS.find(b => b.key === selected)?.key ?? BOARDS[0].key;
  });
  const board = BOARDS.find(b => b.key === key)!;
  const order = useMemo(() => CHARACTERS.map(c => ({ id: c.id, v: board.value(HISTORIES[c.id].summary) })).sort((a, b) => b.v - a.v), [board]);
  const group = (v: number) => { const at = board.cuts.findIndex(cut => v >= cut); return at < 0 ? 3 : at; };
  return <>
  <TimelineNav selection={{ board: key }} />
  <section className="rankings" aria-labelledby="rank-title">
    <div className="rank-ask">
      <h1 id="rank-title">Ask about all of them</h1>
      <div role="group" aria-label="Question">
        {BOARDS.map(b => <button key={b.key} aria-pressed={b.key === key} onClick={() => setKey(b.key)}>{b.question}</button>)}
      </div>
    </div>
    <div className="leaders" key={key}>
      {order.slice(0, 3).map(({ id }, i) => <Leader key={id} id={id} rank={i + 1} board={board} />)}
    </div>
    <p className="rank-note" aria-live="polite">{board.note} Drawn from every choice we follow, so one good or terrible day does not decide it. <a href="#method">How we judge</a></p>
    <div className={'groups' + (board.dark ? ' dark' : '')}>
      {board.groups.map((name, g) => {
        const here = order.filter(o => group(o.v) === g);
        return here.length > 0 && <section key={name} className={'group g' + g}>
          <h2>{name}</h2>
          <ul>{here.map(({ id }) => <li key={id} style={{ '--c': worldOf(id).color } as CSSProperties}>
            <a href={'#/' + id}><img src={faceUrl(id)} alt="" loading="lazy" /><span>{BY_ID[id].face}</span></a>
          </li>)}</ul>
        </section>;
      })}
    </div>
  </section></>;
}
