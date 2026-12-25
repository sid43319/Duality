import type { CSSProperties } from 'react';
import { BY_ID, CHARACTERS, UNIVERSES } from '../data/characters';
import { answerOf, asked, DOSSIERS, QUESTIONS, THEY, type Question } from '../data/dossiers';
import { HOOK, ROLES, ROLE_OF, shortName } from '../data/roles';
import { REVISED, VERDICTS } from '../data/v3/verdicts';
import { HISTORIES, xTimeline } from '../data/v3/histories';
import { faceUrl, opening } from '../lib/art';
import { HARM, inWords, RISK } from './Dossier';

const MATCHES = [['anakin', 'zuko'], ['bruce', 'matt'], ['lelouch', 'ayanokoji'], ['joker', 'palpatine'],
  ['snape', 'draco'], ['azula', 'kushida'], ['magneto', 'frank'], ['luke', 'harry']];
const go = (a: string, b: string) => { location.hash = `versus/${a}/${b}`; };
const verdict = (id: string) => (xTimeline === 'revised' && REVISED[id]) || VERDICTS[id];

function Pick({ id, label, onPick }: { id: string; label: string; onPick: (id: string) => void }) {
  return <select value={id} aria-label={label} onChange={e => onPick(e.target.value)}>
    {Object.entries(UNIVERSES).map(([key, u]) => <optgroup key={key} label={u.name}>
      {CHARACTERS.filter(c => c.universe === key).map(c => <option key={c.id} value={c.id}>{c.face}</option>)}</optgroup>)}
  </select>;
}

/** Two people side by side, on the questions and scores both of them have. */
export function Versus({ a: wantA, b: wantB }: { a?: string; b?: string }) {
  const a = wantA && Object.hasOwn(DOSSIERS, wantA) ? wantA : 'anakin';
  const b = wantB && Object.hasOwn(DOSSIERS, wantB) && wantB !== a ? wantB : a === 'zuko' ? 'anakin' : 'zuko';
  const pair = [a, b];
  const all = Object.keys(QUESTIONS) as Question[];
  const both = all.filter(q => answerOf(a, q) && answerOf(b, q));
  // With little in common, show what only one of them has faced as well.
  const rows = both.length > 2 ? both : [...both, ...all.filter(q => !both.includes(q) && (answerOf(a, q) || answerOf(b, q)))].slice(0, 4);
  const same = both.filter(q => answerOf(a, q)![1] === answerOf(b, q)![1]).length;
  const bars = [
    { name: 'Harm done', words: HARM, of: (id: string) => HISTORIES[id].summary.position.x, dark: true },
    { name: 'Acts for others', words: ['Rarely', 'Sometimes', 'Often', 'Nearly always'], of: (id: string) => HISTORIES[id].summary.position.y, dark: false },
    { name: 'What they risk', words: RISK, of: (id: string) => HISTORIES[id].summary.sacrifice, dark: false },
  ];
  const surprise = () => {
    const [x, y] = [...CHARACTERS].sort(() => Math.random() - .5);
    go(x.id, y.id);
  };
  return <section className="versus" aria-labelledby="vs-title">
    <h1 id="vs-title" className="vs-title">{BY_ID[a].face} <i>or</i> {BY_ID[b].face}?</h1>
    <div className="vs-top">{pair.map((id, i) => <div key={i} className="vs-one" data-role={ROLE_OF[id]}>
      <div className="vs-pic"><img src={opening(id)[0].src} alt="" style={{ objectPosition: opening(id)[0].focus }}
        className={opening(id)[0].focus ? '' : 'half'} /></div>
      <div className="vs-id">
        <Pick id={id} label={i ? 'Second character' : 'First character'} onPick={x => i ? go(a, x) : go(x, b)} />
        <p className="dos-role">{ROLES[ROLE_OF[id]].one}</p>
        <p>{HOOK[id]}</p>
      </div>
    </div>)}</div>

    <section className="vs-would" aria-labelledby="vs-would">
      <h2 id="vs-would">Would they…</h2>
      <p>{both.length ? <>They give the same answer to {same} of {both.length}{same === both.length && ROLE_OF[a] !== ROLE_OF[b]
        && `, and still one ends up ${ROLES[ROLE_OF[a]].one} and the other ${ROLES[ROLE_OF[b]].one}`}.</>
        : 'Their stories test them in different ways.'}</p>
      <ul>{rows.map(q => <li key={q}>
          <h3>{asked(q, THEY)}</h3>
          {pair.map((id, i) => { const [, answer, why] = answerOf(id, q) ?? [, '?', 'We never see this one.'];
            return <p key={i}><b className={answer === '?' ? 'unknown' : answer.toLowerCase()}>{answer}</b><span className="sr">{BY_ID[id].face}: </span>{why}</p>; })}
        </li>)}</ul>
    </section>

    <dl className="vs-bars">{bars.map(({ name, words, of, dark }) => <div key={name} className={dark ? 'dark' : ''}>
      <dt>{name}</dt>
      {pair.map((id, i) => <dd key={i} style={{ '--v': Math.max(2, of(id)) + '%' } as CSSProperties}>
        <span className="sr">{BY_ID[id].face}: </span>{inWords(of(id), words)}</dd>)}
    </div>)}</dl>

    <div className="vs-verdicts">{pair.map((id, i) => <div key={i}>
      <h2>{shortName(id, BY_ID[id].face)}</h2><p>{verdict(id)}</p><a href={'#/' + id}>See the whole story →</a></div>)}</div>

    <section className="vs-more" aria-labelledby="vs-more">
      <h2 id="vs-more">Try another</h2>
      <ul>{MATCHES.filter(m => m.join() !== pair.join()).slice(0, 7).map(([x, y]) => <li key={x}><a href={`#versus/${x}/${y}`}>
        <img src={faceUrl(x)} alt="" /><img src={faceUrl(y)} alt="" />
        <span>{shortName(x, BY_ID[x].face)} or {shortName(y, BY_ID[y].face)}</span></a></li>)}
        <li><button onClick={surprise}>Surprise me</button></li></ul>
    </section>
  </section>;
}
