import { useMemo, useState, type CSSProperties } from 'react';
import { BY_ID, CHARACTERS, UNIVERSES, firstName } from '../data/characters';
import { TIE_KINDS, WEBS, type Tie } from '../data/webs';
import { HISTORIES } from '../data/v3/histories';
import { identityCopy } from '../data/v3/copy';
import { backdropUrl, faceUrl, opening } from '../lib/art';
import type { UniverseId } from '../types';
import { Atlas } from './Atlas';

const WORLDS = Object.keys(UNIVERSES) as UniverseId[];
const castOf = (u: UniverseId) => CHARACTERS.filter(c => c.universe === u);
const accent = (u: UniverseId) => ({ '--c': UNIVERSES[u].color }) as CSSProperties;

/** Nine windows side by side. Pointing at one opens it. */
export function Worlds() {
  return <section className="worlds" aria-labelledby="worlds-title">
    <div className="worlds-head">
      <h1 id="worlds-title">Choose a world</h1>
      <p>Each one has its own idea of what a good person is.</p>
    </div>
    <div className="windows">
      {WORLDS.map(u => <a key={u} href={'#/world/' + u} className={'window ' + u} style={accent(u)}>
        <img src={backdropUrl(u)} alt="" loading="lazy" />
        <strong>{UNIVERSES[u].name}</strong>
        <div>
          <p>{WEBS[u].blurb}</p>
          <span className="faces">{castOf(u).map(c => <img key={c.id} src={faceUrl(c.id)} alt={c.face} title={c.face} loading="lazy" />)}</span>
        </div>
      </a>)}
    </div>
  </section>;
}

const DARK = new Set(['enemies', 'rivals', 'betrayal', 'manipulation']);
const said = (t: Tie) => `${firstName(BY_ID[t.a])} ${t.label}`;
type Pick = { who: string } | { tie: number };
const W = 1000, H = 660;

/** Curved lines between people. Two ties between the same pair bow away from each other. */
function curves(ties: Tie[], at: Record<string, [number, number]>) {
  const pair = (t: Tie) => [t.a, t.b].sort().join();
  return ties.map((t, i) => {
    const [[ax, ay], [bx, by]] = pair(t).split(',').map(id => at[id]);
    const same = ties.flatMap((o, j) => pair(o) === pair(t) ? [j] : []);
    const dx = bx - ax, dy = by - ay, mx = (ax + bx) / 2, my = (ay + by) / 2;
    const outward = Math.sign(-dy * (mx - W / 2) + dx * (my - H / 2)) || 1;
    const bend = same.length === 1 ? 0.09 * outward : (same.indexOf(i) - (same.length - 1) / 2) * 0.3;
    return `M${ax},${ay} Q${mx - dy * bend},${my + dx * bend} ${bx},${by}`;
  });
}

function Ties({ u }: { u: UniverseId }) {
  const { ties, at } = WEBS[u];
  const cast = castOf(u);
  // Open on the busiest person, so the panel starts with a story instead of instructions.
  const busiest = useMemo(() => [...cast].sort((a, b) =>
    ties.filter(t => t.a === b.id || t.b === b.id).length - ties.filter(t => t.a === a.id || t.b === a.id).length)[0].id, [cast, ties]);
  const [pick, setPick] = useState<Pick>({ who: busiest });
  const lines = useMemo(() => curves(ties, at), [ties, at]);
  const on = (i: number) => 'tie' in pick ? pick.tie === i : ties[i].a === pick.who || ties[i].b === pick.who;
  const lit = new Set('who' in pick ? [pick.who] : []);
  ties.forEach((t, i) => { if (on(i)) lit.add(t.a).add(t.b); });
  const shown = ties.map((t, i) => ({ t, i })).filter(({ i }) => on(i));

  return <section className="ties" aria-labelledby="ties-title">
    <div className="ties-head">
      <h2 id="ties-title">Who they are to each other</h2>
      <p><i /> Held together <i className="dark" /> Torn apart</p>
    </div>
    <div className="ties-body">
      <div className="ties-web">
        <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" aria-hidden="true">
          {lines.map((d, i) => <g key={i} className={(DARK.has(ties[i].kind) ? 'dark' : '') + (on(i) ? ' on' : '')} onClick={() => setPick({ tie: i })}>
            <path d={d} /><path className="hit" d={d} />
          </g>)}
        </svg>
        <ul>{cast.map(({ id, face }) => <li key={id} className={lit.has(id) ? 'lit' : ''}
          style={{ left: at[id][0] / W * 100 + '%', top: at[id][1] / H * 100 + '%' }}>
          <button aria-pressed={'who' in pick && pick.who === id} onClick={() => setPick({ who: id })}><img src={faceUrl(id)} alt="" /><span>{face}</span></button>
        </li>)}</ul>
      </div>
      <div className="ties-text" aria-live="polite">
        <h3>{'who' in pick ? BY_ID[pick.who].face : `${BY_ID[ties[pick.tie].a].face} and ${BY_ID[ties[pick.tie].b].face}`}</h3>
        <ul>{shown.map(({ t, i }) => <li key={i} className={DARK.has(t.kind) ? 'dark' : ''}>
          <p className="when">{TIE_KINDS[t.kind].name}{t.ver && ` · ${t.ver}`}</p>
          <button onClick={() => setPick({ tie: i })}>{said(t)}</button>
          {(shown.length === 1 || i === shown[0].i) && <p>{t.text}</p>}
        </li>)}</ul>
        <a href={'#/' + ('who' in pick ? pick.who : ties[pick.tie].a)}>{firstName(BY_ID['who' in pick ? pick.who : ties[pick.tie].a])}’s full story ↗</a>
      </div>
    </div>
  </section>;
}

export function World({ u }: { u: UniverseId }) {
  const world = UNIVERSES[u];
  const cast = castOf(u);
  const next = WORLDS[(WORLDS.indexOf(u) + 1) % WORLDS.length];
  return <main className={'world-page ' + u} style={accent(u)}>
    <header className="world-hero">
      <img src={backdropUrl(u)} alt="" />
      <a className="back" href="#worlds">← All worlds</a>
      <div>
        <p className="when">{world.medium}</p>
        <h1>{world.name}</h1>
        <p className="ask">{WEBS[u].blurb}</p>
      </div>
    </header>
    <section className="world-cast" style={{ '--cols': cast.length > 5 ? Math.ceil(cast.length / 2) : cast.length } as CSSProperties} aria-label={'Characters in ' + world.name}>
      {cast.map(c => <a key={c.id} href={'#/' + c.id}>
        <span className="halves">{opening(c.id).map(({ src, focus }) => <img key={src} src={src} alt="" loading="lazy" style={{ objectPosition: focus }} />)}</span>
        <b>{c.face}</b>
        <span className="label">{identityCopy(HISTORIES[c.id].summary, HISTORIES[c.id].timeline).name}</span>
        <span className="ask">{c.question}</span>
      </a>)}
    </section>
    <Ties u={u} />
    <Atlas start={cast[0].id} world={u} />
    <a className="world-next" href={'#/world/' + next} style={accent(next)}>
      <img src={backdropUrl(next)} alt="" loading="lazy" />
      <span>Next world</span>{UNIVERSES[next].name}
    </a>
  </main>;
}
