import { useState, type CSSProperties } from 'react';
import { BY_ID } from '../data/characters';
import { worldOf } from '../data/v3/histories';
import { opening, sceneUrl } from '../lib/art';

/** The headline cases. Labels name what each side of the seam shows. */
type Feature = { id: string; left: string[]; right: string[]; question: string; art?: string[] };
const FEATURES: Feature[] = [
  { id: 'anakin', left: ['The face', 'Anakin Skywalker'], right: ['The mask', 'Darth Vader'], question: 'Can one act redeem a life?' },
  { id: 'hermione', left: ['Loyalty', 'Staying with Harry'], right: ['Control', 'Wiping her parents'], question: 'Can love excuse taking away a choice?',
    art: ['hermione-7', 'hermione-5'] },
  { id: 'lelouch', left: ['The student', 'Lelouch Lamperouge'], right: ['The rebel', 'Zero'], question: 'Can you build a just world with unjust means?' },
  { id: 'norman', left: ['The father', 'Norman Osborn'], right: ['The monster', 'Green Goblin'], question: 'Is a monster made, or merely revealed?' },
  { id: 'bruce', left: ['The man', 'Bruce Wayne'], right: ['The mask', 'Batman'], question: 'Is mercy worth what it costs?' },
];

export function Poster({ onFeature, explore }: { onFeature: (id: string) => void; explore: () => void }) {
  const [at, setAt] = useState(0);
  const [split, setSplit] = useState(50);
  const { id, left, right, question, art } = FEATURES[at];
  const halves: { src: string; focus?: string }[] = art ? art.map(n => ({ src: sceneUrl(n) })) : opening(id);
  const next = (at + 1) % FEATURES.length;
  const go = (i: number) => { setAt(i); setSplit(50); onFeature(FEATURES[i].id); };
  return <section className={'poster ' + id} style={{ '--split': split + '%' } as CSSProperties} aria-label="Featured character">
    <div className="poster-art" key={id}>
      {halves.map(({ src, focus }) => <img key={src} src={src} alt="" draggable={false} style={{ objectPosition: focus }} />)}
      <div className="poster-line"><span aria-hidden="true">‹　›</span></div>
      <input type="range" min={0} max={100} value={split} aria-label="Reveal either side of the portrait"
        aria-valuetext={`${left[1]} ${split}%, ${right[1]} ${100 - split}%`}
        onChange={e => setSplit(e.target.valueAsNumber)} />
    </div>
    <div className="poster-index">
      <a href={'#/' + id}>{worldOf(id).name}<span>{BY_ID[id].face} ↗</span></a>
      <button onClick={() => go(next)}>Next<span>{BY_ID[FEATURES[next].id].face} →</span></button>
    </div>
    <div className="poster-names">
      {[left, right].map(([label, name]) => <div key={label}><small>{label}</small>{name}</div>)}
    </div>
    <div className="poster-copy">
      <p>Drag the seam to reveal both sides</p>
      <h1>{question}</h1>
      <button className="paper-button" onClick={explore}>Explore the moral map ↓</button>
    </div>
  </section>;
}
