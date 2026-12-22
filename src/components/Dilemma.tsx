import { useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { BY_ID, firstName } from '../data/characters';
import { HISTORIES } from '../data/v3/histories';
import { signatureScene } from '../lib/art';

const DILEMMAS = [
  { id: 'hermione', title: 'Wiping her parents', options: ['Erase their memories and leave them safe', 'Tell them the truth and let them decide'] },
  { id: 'luke', title: 'Leaving Dagobah', options: ['Finish the training first', 'Go to them now, ready or not'] },
  { id: 'dumbledore', title: 'The silence', options: ['Tell Harry everything', 'Keep it from him, for his own good'] },
];

/** One big scene at a time: decide first, then see what they did. Neither answer is marked right or wrong. */
export function Dilemma() {
  const [at, setAt] = useState(0);
  const [answer, setAnswer] = useState('');
  const result = useRef<HTMLParagraphElement>(null);
  const question = useRef<HTMLHeadingElement>(null);
  const { id, title, options } = DILEMMAS[at];
  const { scene } = HISTORIES[id].timeline.find(t => t.scene.title === title)!;
  const art = signatureScene(id, scene.still)!;
  return <section className="dilemma" aria-labelledby="dilemma-title">
    <img key={id} src={art.src} alt="" loading="lazy" style={{ objectPosition: art.focus }} />
    <div>
      <p className="when">You are {BY_ID[id].face}</p>
      <h2 id="dilemma-title" ref={question} tabIndex={-1}>{scene.q}</h2>
      <p>{scene.setup}</p>
      {answer ? <>
        <p ref={result} tabIndex={-1} className="did"><small>You said</small>{answer}</p>
        <p className="did"><small>What {firstName(BY_ID[id])} did</small>{scene.choice}</p>
        <div className="dilemma-next">
          {at + 1 < DILEMMAS.length ? <button onClick={() => {
            flushSync(() => { setAt(at + 1); setAnswer(''); });
            question.current?.focus({ preventScroll: true });
          }}>Another choice →</button>
            : <a href="#/quiz">Take the full test →</a>}
          <a href={'#/' + id}>{firstName(BY_ID[id])}’s full story ↗</a>
        </div>
      </> : <div className="dilemma-options">{options.map(o => <button key={o} onClick={() => {
        flushSync(() => setAnswer(o));
        result.current?.focus({ preventScroll: true });
      }}>{o}</button>)}</div>}
    </div>
  </section>;
}
