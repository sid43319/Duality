import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { BY_ID, CHARACTERS, firstName } from '../data/characters';
import { DOSSIERS } from '../data/dossiers';
import { HOOK, ROLES, ROLE_OF } from '../data/roles';
import { HISTORIES, worldOf, type Step } from '../data/v3/histories';
import { faceUrl, opening, signatureScene, stillUrl } from '../lib/art';

const pick = (v: number, words: string[]) => words[Math.min(words.length - 1, Math.floor(v / (100 / words.length)))];
/** The model's reading of one scene, said in words with a bar behind them. */
const meters = ({ reading: r }: Step) => [
  { name: 'Harm done', v: r.x, word: pick(r.x, ['Almost none', 'Some', 'Serious', 'Devastating']), dark: true },
  { name: 'Done for others', v: r.benevolence, word: pick(r.benevolence, ['Not at all', 'A little', 'Partly', 'Completely']), dark: false },
  { name: 'Done for himself', v: r.selfInterest, word: pick(r.selfInterest, ['Not at all', 'A little', 'Partly', 'Completely']), dark: true },
  { name: 'What he risked', v: r.sacrifice, word: pick(r.sacrifice, ['Nothing', 'A little', 'A lot', 'Everything']), dark: false },
];

export function DossierPage({ id }: { id: string }) {
  const c = BY_ID[id], d = DOSSIERS[id], role = ROLE_OF[id];
  const steps = HISTORIES[id].timeline.filter(t => t.reading.weight);
  const find = (title: string) => steps.findIndex(t => t.scene.title === title);
  const [at, setAt] = useState(() => find(d.turning.scene));
  const story = useRef<HTMLElement>(null);
  const panel = useRef<HTMLHeadingElement>(null);
  const line = useRef<HTMLDivElement>(null);
  // On phones the line scrolls sideways, so bring the chosen picture to the middle.
  useEffect(() => {
    const box = line.current, li = box?.querySelectorAll('li')[at];
    if (box && li) box.scrollTo({ left: li.offsetLeft - box.clientWidth / 2 });
  }, [at]);
  /** Jump to a scene from anywhere on the page. */
  const open = (title: string) => {
    setAt(find(title));
    story.current?.scrollIntoView();
    panel.current?.focus({ preventScroll: true });
  };
  const now = steps[at], { scene } = now;
  const big = signatureScene(id, scene.still);
  const from = scene.source ?? scene.when;
  // Light choices sit high, dark ones low.
  const points = steps.map((t, i) => [((i + .5) / steps.length) * 100, 88 - t.reading.light * .76]);
  const mates = CHARACTERS.filter(o => o.universe === c.universe);
  const next = mates[(mates.findIndex(o => o.id === id) + 1) % mates.length];

  return <main className="profile dossier" data-role={role}>
    <header className="dos-top">
      <div className="dos-art" aria-hidden="true">
        {opening(id).map(({ src, focus }) => <div key={src}><img src={src} alt="" style={{ objectPosition: focus }} /></div>)}
        <b>{c.face.split(' ')[0]}</b><b>{c.mask}</b>
      </div>
      <div className="dos-id">
        <a href={`#/world/${c.universe}`}>{worldOf(id).name}</a>
        <h1>{c.face}</h1>
        <p className="dos-role">{ROLES[role].one}</p>
        <p className="ask">{HOOK[id]}</p>
        <p className="dos-who">{d.who}</p>
        <dl>{d.facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
      </div>
    </header>

    <div className="dos-two">
      <section aria-labelledby="known-title">
        <h2 id="known-title">Known for</h2>
        <ul className="dos-known">{d.known.map(k => <li key={k.text} className={k.good ? 'good' : 'bad'}>
          <i aria-hidden="true">{k.good ? '+' : '−'}</i>
          {k.scene ? <button onClick={() => open(k.scene!)}>{k.text}</button> : <span>{k.text}</span>}
        </li>)}</ul>
      </section>
      <section aria-labelledby="would-title">
        <h2 id="would-title">Would he…</h2>
        <ul className="dos-would">{d.would.map(w => <li key={w.ask}>
          <button onClick={() => open(w.scene)}>
            <b className={w.answer.toLowerCase()}>{w.answer}</b><span><strong>{w.ask}</strong>{w.why}</span>
          </button>
        </li>)}</ul>
      </section>
    </div>

    <section className="dos-story" ref={story} aria-labelledby="story-title">
      <div className="dos-story-head">
        <h2 id="story-title">His story in {steps.length} choices</h2>
        <p>High is his best, low is his worst. Pick any picture.</p>
      </div>
      <div className="dos-line" ref={line} style={{ '--n': steps.length } as CSSProperties}>
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <polyline points={points.map(p => p.join(',')).join(' ')} vectorEffect="non-scaling-stroke" /></svg>
        <ol>{steps.map((t, i) => <li key={t.scene.title} style={{ '--x': points[i][0] + '%', '--y': points[i][1] + '%' } as CSSProperties}>
          <button aria-pressed={i === at} onClick={() => setAt(i)} className={t.scene.title === d.turning.scene ? 'turning' : ''}>
            <img src={stillUrl(id, t.scene.still) ?? faceUrl(id)} alt="" /><span>{t.scene.title}</span>
          </button></li>)}</ol>
      </div>
      <article className="dos-scene">
        <div className="dos-pic">
          <img key={scene.title} src={big?.src ?? stillUrl(id, scene.still) ?? faceUrl(id)} alt="" style={{ objectPosition: big?.focus }} />
        </div>
        <div className="dos-text">
          <p className="when">{from}{scene.title === d.turning.scene && <strong> · {d.turning.line}</strong>}</p>
          <h3 ref={panel} tabIndex={-1}>{scene.title}</h3>
          <p>{scene.setup}</p>
          <p className="did">{scene.choice}</p>
          <dl className="dos-meters">{meters(now).map(m => <div key={m.name} className={m.dark ? 'dark' : ''}>
            <dt>{m.name}</dt><dd>{m.word}</dd><i style={{ width: Math.max(2, m.v) + '%' }} aria-hidden="true" /></div>)}</dl>
          <div className="dos-step">
            <button disabled={!at} onClick={() => setAt(at - 1)}>← Before</button>
            <span aria-live="polite">{at + 1} of {steps.length}</span>
            <button disabled={at + 1 === steps.length} onClick={() => setAt(at + 1)}>After →</button>
          </div>
        </div>
      </article>
    </section>

    <section className="dos-case" aria-label="The argument">
      <div><h2>In his defence</h2><p>{d.defence}</p></div>
      <div><h2>Against him</h2><p>{d.charge}</p></div>
    </section>

    <div className="dos-two dos-people">
      <section aria-labelledby="people-title">
        <h2 id="people-title">People who shaped him</h2>
        <ul>{d.people.map(([who, line]) => <li key={who}><a href={'#/' + who}>
          <img src={faceUrl(who)} alt="" loading="lazy" /><span><b>{BY_ID[who].face}</b>{line}</span></a></li>)}</ul>
      </section>
      <section aria-labelledby="like-title">
        <h2 id="like-title">Characters like {firstName(c)}</h2>
        <ul>{d.like.map(([who, why]) => <li key={who}><a href={'#/' + who}>
          <img src={faceUrl(who)} alt="" loading="lazy" /><span><b>{BY_ID[who].face} <small>{ROLES[ROLE_OF[who]].one}</small></b>{why}</span></a></li>)}</ul>
      </section>
    </div>
    <a className="dos-next" href={'#/' + next.id}>Next in {worldOf(id).name}: <b>{next.face} →</b></a>
  </main>;
}
