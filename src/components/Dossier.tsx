import { useEffect, useMemo, useRef, useState, type CSSProperties } from 'react';
import { BY_ID, CHARACTERS } from '../data/characters';
import { asked, DOSSIERS, wordsFor, type Words } from '../data/dossiers';
import { HOOK, ROLES, ROLE_OF, shortName } from '../data/roles';
import { telling } from '../data/v3/copy';
import { WHAT_IFS } from '../data/whatIf';
import { HISTORIES, tellings, worldOf, type Step } from '../data/v3/histories';
import { faceUrl, opening, signatureScene, stillUrl } from '../lib/art';

export const inWords = (v: number, words: string[]) => words[Math.min(words.length - 1, Math.floor(v / (100 / words.length)))];
export const HARM = ['Almost none', 'Some', 'Real', 'Severe', 'Devastating'];
const SHARE = ['Not at all', 'A little', 'Partly', 'Completely'];
export const RISK = ['Nothing', 'A little', 'A lot', 'Everything'];
/** The model's reading of one scene, said in words with a bar behind them. */
export const meters = (r: Step['reading'], w: Pick<Words, 'self' | 'they'>) => [
  { name: 'Harm done', v: r.x, word: inWords(r.x, HARM), dark: true },
  { name: 'Done for others', v: r.benevolence, word: inWords(r.benevolence, SHARE), dark: false },
  { name: `Done for ${w.self}`, v: r.selfInterest, word: inWords(r.selfInterest, SHARE), dark: true },
  { name: `What ${w.they} risked`, v: r.sacrifice, word: inWords(r.sacrifice, RISK), dark: false },
];

/** Small originals stay small: never past 1.5 times their own size. */
export function capSize(img: HTMLImageElement) {
  img.style.maxWidth = img.naturalWidth * 1.5 + 'px';
  img.style.maxHeight = img.naturalHeight * 1.5 + 'px';
}

/** Both endings of the Telltale games belong to one chapter. */
const chapterOf = (key: string) => key.startsWith('Telltale') ? 'Telltale' : key;
/** Tellings that share no scenes sit side by side and are never joined. Books and films share theirs. */
function arrange(id: string) {
  const { timeline } = HISTORIES[id];
  const own = timeline.map(t => [...new Set(t.continuities.map(chapterOf))]);
  const apart = tellings(id).length > 1 && own.every(o => o.length === 1);
  if (!apart) return { steps: timeline, chapters: [] };
  const names = [...new Set(own.flat())];
  const groups = names.map(name => ({ name, steps: timeline.filter((_, i) => own[i][0] === name) }));
  return { steps: groups.flatMap(g => g.steps), chapters: groups.map(g => ({ name: telling(g.name), size: g.steps.length })) };
}

export function SplitArt({ halves }: { halves: { src: string; focus?: string }[] }) {
  return <>{halves.map(({ src, focus }, i) =>
    <div key={i} className={focus ? 'scene' : ''}><img src={src} alt="" style={{ objectPosition: focus }} onLoad={e => { if (focus) capSize(e.currentTarget); }} /></div>)}</>;
}

export function DossierPage({ id }: { id: string }) {
  const c = BY_ID[id], d = DOSSIERS[id], w = wordsFor(id), name = shortName(id, c.face);
  const { steps, chapters } = useMemo(() => arrange(id), [id]);
  const free = steps.every(t => t.reading.weight);
  const find = (title: string) => steps.findIndex(t => t.scene.title === title);
  const [at, setAt] = useState(() => find(d.turning[0]));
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
  // Light choices sit high, dark ones low. Scenes nobody chose sit in the middle.
  const points = steps.map((t, i) => [((i + .5) / steps.length) * 100, t.reading.weight ? 76 - t.reading.light * .62 : 45]);
  const runs = steps.reduce<number[][]>((out, t, i) => {
    const joined = i && (!chapters.length || steps[i - 1].continuities.some(v => t.continuities.includes(v)));
    if (joined) out[out.length - 1].push(i); else out.push([i]);
    return out;
  }, []);
  const mates = CHARACTERS.filter(o => o.universe === c.universe);
  const next = mates[(mates.findIndex(o => o.id === id) + 1) % mates.length];
  const whatIf = WHAT_IFS.find(o => o.id === id);
  const Their = w.their === 'her' ? 'Her' : 'His';

  return <main className="profile dossier" data-role={ROLE_OF[id]}>
    <header className="dos-top">
      <div className="dos-art" aria-hidden="true">
        <SplitArt halves={opening(id)} />
        <b>{name}</b><b>{c.mask}</b>
      </div>
      <div className="dos-id">
        <a href={`#/world/${c.universe}`}>{worldOf(id).name}</a>
        <h1>{c.face}</h1>
        <p className="dos-role">{ROLES[ROLE_OF[id]].one}</p>
        <p className="ask">{HOOK[id]}</p>
        <p className="dos-who">{d.who}</p>
        <dl>{d.facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
      </div>
    </header>

    <div className="dos-two">
      <section aria-labelledby="known-title">
        <h2 id="known-title">Known for</h2>
        <ul className="dos-known">{d.known.map(([sign, text, at]) => <li key={text} className={sign === '+' ? 'good' : 'bad'}>
          <i aria-hidden="true">{sign === '+' ? '+' : '−'}</i>
          {at ? <button onClick={() => open(at)}>{text}</button> : <span>{text}</span>}
        </li>)}</ul>
      </section>
      <section aria-labelledby="would-title">
        <h2 id="would-title">Would {w.they}…</h2>
        <ul className="dos-would">{d.would.map(([ask, answer, why, at]) => <li key={ask}>
          <button onClick={() => open(at)}>
            <b className={answer.toLowerCase()}>{answer}</b><span><strong>{asked(ask, w)}</strong>{why}</span>
          </button>
        </li>)}</ul>
      </section>
    </div>

    <section className="dos-story" ref={story} aria-labelledby="story-title">
      <div className="dos-story-head">
        <h2 id="story-title">{Their} story in {steps.length} {free ? 'choices' : 'moments'}</h2>
        <p>High is {w.their} best, low is {w.their} worst. Pick any picture.
          {chapters.length > 1 && ' Each version of the story has its own line.'}</p>
        {whatIf && <a className="dos-whatif" href={'#whatif/' + id}>What if {whatIf.ask} →</a>}
      </div>
      <div className="dos-line" ref={line} style={{ '--n': steps.length } as CSSProperties}>
        {chapters.length > 1 && <div className="dos-chapters">
          {chapters.map(({ name, size }) => <span key={name} style={{ flexGrow: size }}>{name}</span>)}</div>}
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          {runs.map(run => <polyline key={run[0]} points={run.map(i => points[i].join(',')).join(' ')} vectorEffect="non-scaling-stroke" />)}</svg>
        <ol>{steps.map((t, i) => <li key={t.scene.title} style={{ '--x': points[i][0] + '%', '--y': points[i][1] + '%' } as CSSProperties}>
          <button aria-pressed={i === at} onClick={() => setAt(i)} className={t.reading.weight ? '' : 'unfree'}>
            <img src={stillUrl(id, t.scene.still) ?? faceUrl(id)} alt="" /><span>{t.scene.title}</span>
          </button></li>)}</ol>
      </div>
      <article className="dos-scene">
        <div className="dos-pic">
          <img key={scene.title} src={big?.src ?? stillUrl(id, scene.still) ?? faceUrl(id)} alt="" style={{ objectPosition: big?.focus }} onLoad={e => capSize(e.currentTarget)} />
        </div>
        <div className="dos-text">
          <p className="when">{scene.source ?? scene.when}{scene.title === d.turning[0] && <strong> · {d.turning[1]}</strong>}</p>
          <h3 ref={panel} tabIndex={-1}>{scene.title}</h3>
          <p>{scene.setup}</p>
          <p className="did">{scene.choice}</p>
          {now.reading.weight
            ? <dl className="dos-meters">{meters(now.reading, w).map(m => <div key={m.name} className={m.dark ? 'dark' : ''}>
              <dt>{m.name}</dt><dd>{m.word}</dd><i style={{ width: Math.max(2, m.v) + '%' }} aria-hidden="true" /></div>)}</dl>
            : <p className="dos-unfree">This was not a free choice, so it does not count for or against {w.them}.</p>}
          <div className="dos-step">
            <button disabled={!at} onClick={() => setAt(at - 1)}>← Before</button>
            <span aria-live="polite">{at + 1} of {steps.length}</span>
            <button disabled={at + 1 === steps.length} onClick={() => setAt(at + 1)}>After →</button>
          </div>
        </div>
      </article>
    </section>

    <section className="dos-case" aria-label="The argument">
      <div><h2>In {w.their} defence</h2><p>{d.defence}</p></div>
      <div><h2>Against {w.them}</h2><p>{d.charge}</p></div>
    </section>

    <div className="dos-two dos-people">
      <section aria-labelledby="people-title">
        <h2 id="people-title">Who shaped {w.them}</h2>
        <ul>{d.people.map(([who, line]) => <li key={who}><a href={'#/' + who}>
          <img src={faceUrl(who)} alt="" loading="lazy" /><span><b>{BY_ID[who].face}</b>{line}</span></a></li>)}</ul>
      </section>
      <section aria-labelledby="like-title">
        <h2 id="like-title">Characters like {name}</h2>
        <ul>{d.like.map(([who, why]) => <li key={who}><a href={'#/' + who}>
          <img src={faceUrl(who)} alt="" loading="lazy" /><span><b>{BY_ID[who].face} <small>{ROLES[ROLE_OF[who]].one}</small></b>{why}</span></a></li>)}</ul>
      </section>
    </div>
    <nav className="dos-next" aria-label="Where next">
      <a href={`#versus/${id}/${d.like[0][0]}`}>Compare: <b>{name} or {shortName(d.like[0][0], BY_ID[d.like[0][0]].face)}?</b></a>
      <a href={'#/' + next.id}>Next in {worldOf(id).name}: <b>{next.face} →</b></a>
    </nav>
  </main>;
}
