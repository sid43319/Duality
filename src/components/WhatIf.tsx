import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { BY_ID } from '../data/characters';
import { wordsFor } from '../data/dossiers';
import { ROLES, ROLE_OF, shortName, type Role } from '../data/roles';
import { WHAT_IFS, split } from '../data/whatIf';
import { faceUrl, signatureScene, stillUrl } from '../lib/art';
import { capSize } from './Dossier';
import { MoralMap } from './MoralMap';
import { useScrolledToCurrent } from './Nav';

/** Enough of the past to see where they stood. */
const PAST = 4;
const high = (light: number) => 78 - light * .62;

/** One choice, taken the other way. The real story stays on the page so the two can be compared. */
export function WhatIf({ start }: { start?: string }) {
  const w = WHAT_IFS.find(o => o.id === start) ?? WHAT_IFS[0];
  const { id } = w, c = BY_ID[id], name = shortName(id, c.face), they = wordsFor(id);
  const whole = split(w), { guesses, before, after, good } = whole;
  const from = Math.min(PAST, whole.from), real = whole.real.slice(whole.from - from);
  // Both lines share their columns, so the split is easy to see.
  const columns = Math.max(real.length, from + guesses.length);
  const [changed, setChanged] = useState(false);
  const tabs = useScrolledToCurrent(id);
  const box = useRef<HTMLDivElement>(null);
  // On phones the line scrolls sideways, so bring the split into view.
  useEffect(() => {
    const el = box.current!;
    el.scrollTo({ left: changed ? (el.scrollWidth * (from + 1.5)) / columns - el.clientWidth / 2 : 0 });
  }, [changed, from, columns]);
  const { scene } = real[from];
  const big = signatureScene(id, scene.still);

  const at = (i: number, light: number) => [((i + .5) / columns) * 100, high(light)];
  const truth = real.map((t, i) => at(i, t.reading.light));
  const other = guesses.map((g, i) => at(from + i, g.reading.light));
  const line = (points: number[][], className: string) =>
    <polyline className={className} points={points.map(p => p.join(',')).join(' ')} vectorEffect="non-scaling-stroke" />;
  const lead = truth.slice(from ? from - 1 : 0, from);
  const place = ([x, y]: number[]) => ({ '--x': x + '%', '--y': y + '%' }) as CSSProperties;
  const harm = after.x - before.x, care = after.y - before.y;
  const They = they.they === 'she' ? 'She' : 'He';
  const move = `${They} does ${Math.abs(harm) < 6 ? 'about as much harm' : harm < 0 ? 'less harm' : 'more harm'} and ${
    Math.abs(care) >= 6 ? `acts ${care > 0 ? 'more' : 'less'} for others` : Math.abs(good) < 6 ? 'about as much good' : good > 0 ? 'more good' : 'less good'}.`;
  const tier = (role: Role, label: string) => <div data-role={role}><small>{label}</small><b>{ROLES[role].one}</b></div>;

  return <section className="whatif" aria-labelledby="whatif-title">
    <h1 id="whatif-title">What if…</h1>
    <nav ref={tabs} className="ask-tabs" aria-label="Pick a story">
      {WHAT_IFS.map(o => <a key={o.id} href={'#whatif/' + o.id} aria-current={o.id === id ? 'page' : undefined}>{o.ask}</a>)}
    </nav>

    <article className="wi-choice">
      <div className="wi-pic"><img src={big?.src ?? stillUrl(id, scene.still) ?? faceUrl(id)} alt="" style={{ objectPosition: big?.focus }}
        onLoad={e => capSize(e.currentTarget)} /></div>
      <div className="wi-text">
        <p className="when">{c.face} · {scene.source ?? scene.when}</p>
        <h2>{scene.title}</h2>
        <p>{w.setup ?? scene.setup}</p>
        <div className="wi-pick" role="group" aria-label={`What does ${name} do?`}>
          <button aria-pressed={!changed} onClick={() => setChanged(false)}><small>What happened</small>{w.did}</button>
          <button aria-pressed={changed} onClick={() => setChanged(true)}><small>What if?</small>{w.instead}</button>
        </div>
      </div>
    </article>

    <div ref={box} className={'wi-line' + (changed ? ' changed' : '')} style={{ '--n': columns } as CSSProperties} tabIndex={0} role="group" aria-label="The story, choice by choice">
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        {line(truth.slice(0, from), 'past')}
        {line([...lead, ...truth.slice(from)], 'real')}
        {changed && line([...lead, ...other], 'guess')}
      </svg>
      <ol>
        {real.slice(0, changed ? from : undefined).map((t, i) => <li key={t.scene.title} style={place(truth[i])} className={i === from ? 'here' : ''}>
          <img src={stillUrl(id, t.scene.still) ?? faceUrl(id)} alt="" /><span>{t.scene.title}</span></li>)}
        {changed && guesses.map((g, i) => <li key={g.title} style={place(other[i])} className="made-up"><span>{g.title}</span></li>)}
      </ol>
    </div>
    <p className="wi-key">High is {they.their} best, low is {they.their} worst.{changed && ' Dashed is our guess. The faint line is the real story.'}</p>

    {!changed ? <button className="wi-go" onClick={() => { setChanged(true); box.current?.focus({ preventScroll: true }); }}>Change the choice →</button> : <>
      <div className="wi-tiers" aria-live="polite">
        {tier(ROLE_OF[id], 'What happened')}
        <span aria-hidden="true">→</span>
        {tier(w.role, 'What if')}
        <p>{w.result}</p>
      </div>
      <div className="wi-story">
        <section aria-labelledby="then-title">
          <h2 id="then-title">What we think happens</h2>
          <ol>{guesses.map(g => <li key={g.title}><h3>{g.title}</h3><p>{g.text}</p></li>)}</ol>
          <h2 className="wi-others">Who else it changes</h2>
          <ul>{w.others.map(([who, text, link]) => <li key={who}><h3>{link ? <a href={'#/' + link}>{who}</a> : who}</h3><p>{text}</p></li>)}</ul>
        </section>
        <section aria-labelledby="map-title">
          <h2 id="map-title">Where {name} ends up</h2>
          <p>{move} The dot is the real {name}.</p>
          <MoralMap ids={[id]} selected={id} compact trail={[before, after]} onPick={() => { location.hash = '#/' + id; }} />
        </section>
      </div>
      <section className="dos-case" aria-label="The argument">
        <div><h2>Why we think so</h2><p>{w.because}</p></div>
        <div><h2>Why we could be wrong</h2><p>{w.doubt}</p></div>
      </section>
      <nav className="dos-next" aria-label="Where next">
        <a href={'#/' + id}>The real story: <b>{c.face}</b></a>
        {(next => <a href={'#whatif/' + next.id}>Next: <b>What if {next.ask}</b></a>)(WHAT_IFS[(WHAT_IFS.indexOf(w) + 1) % WHAT_IFS.length])}
      </nav>
    </>}
  </section>;
}
