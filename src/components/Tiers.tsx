import { useState, type CSSProperties } from 'react';
import { BY_ID, UNIVERSES } from '../data/characters';
import { CAST, HOOK, ROLES, ROLE_OF, shortName, type Role } from '../data/roles';
import { WHAT_IFS } from '../data/whatIf';
import { faceUrl } from '../lib/art';

/** Everyone on one tier list. The rows need no explaining; the model stays behind them. */
export function Tiers() {
  const [world, setWorld] = useState('');
  const [over, setOver] = useState('');
  const who = over && BY_ID[over];
  return <section className="tiers" aria-labelledby="tiers-title">
    <div className="tiers-head">
      <h1 id="tiers-title">Hero or monster?</h1>
      {/* A glance at whoever is under the pointer. Their link already says the same to screen readers. */}
      <p className="tiers-say" aria-hidden="true">
        {who ? <><b>{who.face}</b> <i data-role={ROLE_OF[over]}>{ROLES[ROLE_OF[over]].one}</i><span>{HOOK[over]}</span></>
          : <span>{CAST.length} characters, judged by what they actually did. Pick a face to see why.</span>}
      </p>
      <a className="tiers-yours" href="#yours">Disagree? Make your own →</a>
    </div>
    <div className="tiers-worlds" role="group" aria-label="Highlight one world">
      <button aria-pressed={!world} onClick={() => setWorld('')}>Everyone</button>
      {Object.entries(UNIVERSES).map(([key, u]) =>
        <button key={key} aria-pressed={world === key} onClick={() => setWorld(world === key ? '' : key)}>{u.name}</button>)}
    </div>
    <div className="tiers-list">
      {(Object.keys(ROLES) as Role[]).map(role => <section key={role} data-role={role}>
        <h2>{ROLES[role].name}<small>{ROLES[role].line}</small></h2>
        <ul>{CAST.filter(([, r]) => r === role).map(([id]) => <li key={id} className={world && BY_ID[id].universe !== world ? 'dim' : ''}>
          <a href={'#/' + id} aria-label={`${BY_ID[id].face}. ${HOOK[id]}`} style={{ '--c': UNIVERSES[BY_ID[id].universe].color } as CSSProperties}
            onPointerEnter={() => setOver(id)} onPointerLeave={() => setOver('')} onFocus={() => setOver(id)} onBlur={() => setOver('')}>
            <img src={faceUrl(id)} alt="" /><span>{shortName(id, BY_ID[id].face)}</span>
          </a>
        </li>)}</ul>
      </section>)}
    </div>
  </section>;
}

/** Three ways into the cast that start from a question. */
export function Questions() {
  return <section className="ways" aria-label="More ways to compare them">
    <div>
      <h2>Would they…</h2>
      <ul>{[['kill', 'Kill someone?'], ['betray', 'Betray a friend?'], ['spare', 'Spare an enemy?']].map(([q, text]) =>
        <li key={q}><a href={'#would/' + q}>{text}</a></li>)}</ul>
    </div>
    <div>
      <h2>Who is worse?</h2>
      <ul>{[['joker', 'palpatine'], ['anakin', 'zuko'], ['snape', 'draco']].map(([a, b]) =>
        <li key={a}><a href={`#versus/${a}/${b}`}>{shortName(a, BY_ID[a].face)} or {shortName(b, BY_ID[b].face)}?
          <span aria-hidden="true"><img src={faceUrl(a)} alt="" /><img src={faceUrl(b)} alt="" /></span></a></li>)}</ul>
    </div>
    <div>
      <h2>What if…</h2>
      <ul>{WHAT_IFS.slice(0, 3).map(w => <li key={w.id}><a href={'#whatif/' + w.id}>{w.ask}</a></li>)}</ul>
    </div>
  </section>;
}
