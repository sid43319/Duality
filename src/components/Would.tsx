import { useState } from 'react';
import { BY_ID } from '../data/characters';
import { answerOf, asked, QUESTIONS, THEY, type Question } from '../data/dossiers';
import { CAST, shortName } from '../data/roles';
import { HISTORIES } from '../data/v3/histories';
import { faceUrl, stillUrl } from '../lib/art';
import { useScrolledToCurrent } from './Nav';

const KEYS = Object.keys(QUESTIONS) as Question[];
/** Who to open each question on: an answer people will want to argue with. */
const START: Record<Question, string> = { die: 'luke', kill: 'yoda', spare: 'shirley', betray: 'suzaku', lie: 'dumbledore', innocent: 'katara' };

/** One question put to the whole cast. Every answer opens the scene that proves it. */
export function Would({ start }: { start?: string }) {
  const q = KEYS.find(k => k === start) ?? 'kill';
  const tabs = useScrolledToCurrent(q);
  const [who, setWho] = useState(START[q]);
  const answered = CAST.filter(([id]) => answerOf(id, q)).map(([id]) => ({ id, answer: answerOf(id, q)![1] }));
  const [, answer, why, title] = answerOf(who, q)!;
  const { scene } = HISTORIES[who].timeline.find(t => t.scene.title === title)!;
  const sides = [
    { name: 'Yes', people: answered.filter(a => a.answer === 'Yes') },
    { name: 'Once', people: answered.filter(a => a.answer === 'Once') },
    { name: 'No', people: answered.filter(a => a.answer === 'No') },
  ].filter(s => s.people.length);
  return <section className="ask-all" aria-labelledby="ask-title">
    <h1 id="ask-title">Would they…</h1>
    <nav ref={tabs} className="ask-tabs" aria-label="Pick a question">
      {KEYS.map(k => <a key={k} href={'#would/' + k} aria-current={k === q ? 'page' : undefined}>{asked(k, THEY)}</a>)}
    </nav>
    <article className="ask-proof" aria-live="polite">
      <img src={stillUrl(who, scene.still) ?? faceUrl(who)} alt="" />
      <div>
        <p className="ask-said"><b className={answer.toLowerCase()}>{answer}</b> {BY_ID[who].face}</p>
        <p>{why}</p>
        <a href={'#/' + who}>See the whole story →</a>
      </div>
    </article>
    <div className="ask-sides">{sides.map(({ name, people }) => <section key={name} className={name.toLowerCase()} style={{ flexGrow: people.length }}>
      <h2>{name} <span>{people.length}</span></h2>
      <ul className="faces">{people.map(({ id }) => <li key={id}>
        <button aria-pressed={id === who} onClick={() => setWho(id)}>
          <img src={faceUrl(id)} alt="" /><span>{shortName(id, BY_ID[id].face)}</span></button></li>)}</ul>
    </section>)}</div>
    <p className="ask-rest">Only {answered.length} of {CAST.length} characters are here. The rest never clearly face this one in the scenes we cover, so we do not guess.</p>
  </section>;
}
