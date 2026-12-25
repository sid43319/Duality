import { useEffect, useState, type DragEvent } from 'react';
import { BY_ID, UNIVERSES } from '../data/characters';
import { DOSSIERS, wordsFor } from '../data/dossiers';
import { HOOK, ROLES, shortName, type Role } from '../data/roles';
import { HISTORIES, worldOf } from '../data/v3/histories';
import { faceUrl, stillUrl } from '../lib/art';
import { tierImage } from '../lib/tierImage';
import { compare, decode, encode, ORDER, OURS, ROWS, sorted, type TierList } from '../lib/tierlist';

const SAVED = 'duality-yours';
/** How many you need before a comparison says anything. */
const ENOUGH = 5;
const nameOf = (id: string) => shortName(id, BY_ID[id].face);
const linkTo = (list: TierList) => `${location.origin}${location.pathname}#yours/${encode(list)}`;

function saved(): TierList {
  try { return decode(localStorage.getItem(SAVED)) ?? {}; } catch { return {}; }
}

function Face({ id, pressed, onClick }: { id: string; pressed?: boolean; onClick?: () => void }) {
  const inside = <><img src={faceUrl(id)} alt="" draggable={false} /><span>{nameOf(id)}</span></>;
  return onClick
    ? <button draggable aria-pressed={pressed} aria-label={BY_ID[id].face} onClick={onClick}
      onDragStart={e => { e.dataTransfer.setData('text/plain', id); e.dataTransfer.effectAllowed = 'move'; }}>{inside}</button>
    : <a href={'#/' + id} aria-label={BY_ID[id].face}>{inside}</a>;
}

/** Somebody else's list, opened from a link. */
function Theirs({ list, start }: { list: TierList; start: () => void }) {
  const { same, total } = compare(list, OURS);
  return <section className="tiers yours" aria-labelledby="yours-title">
    <div className="yours-head">
      <h1 id="yours-title">Your friend’s tier list</h1>
      <p>They agree with Duality on {same} of {total}. Make your own to see where the two of you split.</p>
      <button className="yours-go" onClick={start}>Make mine and compare →</button>
    </div>
    <div className="tiers-list">{ROWS.map(role => <section key={role} data-role={role}>
      <h2>{ROLES[role].name}<small>{ROLES[role].line}</small></h2>
      <ul>{ORDER.filter(id => list[id] === role).map(id => <li key={id}><Face id={id} /></li>)}</ul>
    </section>)}</div>
  </section>;
}

const Tag = ({ role }: { role: Role }) => <i data-role={role}>{ROLES[role].one}</i>;

function Versus({ mine, theirs }: { mine: TierList; theirs: TierList }) {
  const { same, total, apart } = compare(mine, theirs);
  return <section className="yours-friend" aria-labelledby="friend-title">
    <h2 id="friend-title">You and your friend agree on {same} of {total}</h2>
    {apart.length > 0 && <ul>{apart.slice(0, 6).map(({ id, mine: a, other: b }) => <li key={id}>
      <a href={'#/' + id}><img src={faceUrl(id)} alt="" /><b>{nameOf(id)}</b></a>
      <p>You <Tag role={a} /></p><p>Them <Tag role={b} /></p>
    </li>)}</ul>}
  </section>;
}

function Argue({ mine, change }: { mine: TierList; change: (id: string, role: Role) => void }) {
  const { same, total, lean, apart } = compare(mine, OURS);
  const [all, setAll] = useState(false);
  const verdict = Math.abs(lean) < .35 ? 'Overall you are about as strict as we are.'
    : lean < 0 ? 'Overall you are more forgiving than we are.' : 'Overall you are harsher than we are.';
  return <section className="yours-argue" aria-labelledby="argue-title">
    <h2 id="argue-title">We agree on {same} of {total}</h2>
    <p className="yours-lean">{apart.length ? verdict : 'Not a single argument. Move someone and we will have one.'}</p>
    <ol>{apart.slice(0, all ? undefined : 3).map(({ id, mine: a, other: b, gap }) => {
      const d = DOSSIERS[id], w = wordsFor(id);
      const { scene } = HISTORIES[id].timeline.find(t => t.scene.title === d.turning[0])!;
      return <li key={id}>
        <img src={stillUrl(id, scene.still) ?? faceUrl(id)} alt="" loading="lazy" />
        <div>
          <h3>{BY_ID[id].face}</h3>
          <p className="yours-both">You <Tag role={a} /> Us <Tag role={b} /></p>
          <p><strong>{gap < 0 ? `The case against ${w.them}` : `In ${w.their} defence`}</strong> {gap < 0 ? d.charge : d.defence}</p>
          <p><strong>The scene that matters</strong> {scene.setup} <b>{scene.choice}</b></p>
          <div className="yours-row">
            <button onClick={() => change(id, b)}>Fair, move {w.them} to {ROLES[b].name}</button>
            <a href={'#/' + id}>See the whole story →</a>
          </div>
        </div>
      </li>;
    })}</ol>
    {apart.length > 3 && !all && <button className="yours-go" onClick={() => setAll(true)}>Show all {apart.length} arguments</button>}
  </section>;
}

export function Yours({ code }: { code?: string }) {
  const theirs = decode(code);
  const [mine, setMine] = useState(saved);
  const [looking, setLooking] = useState(() => !!theirs && encode(theirs) !== encode(saved()));
  const [picked, setPicked] = useState('');
  const [world, setWorld] = useState('');
  const [past, setPast] = useState<TierList[]>([]);
  const [sure, setSure] = useState(false);
  const [said, setSaid] = useState('');
  const friend = theirs && encode(theirs) !== encode(mine) ? theirs : null;

  const inWorld = (id: string) => !world || BY_ID[id].universe === world;
  const waiting = ORDER.filter(id => !mine[id]);
  const now = picked || waiting.find(inWorld) || '';
  const done = sorted(mine);

  function update(next: TierList, words: string) {
    setPast(p => [...p, mine].slice(-60));
    setMine(next);
    setPicked('');
    setSure(false);
    setSaid(words);
    try { localStorage.setItem(SAVED, encode(next)); } catch { /* it still works, it is just not kept */ }
  }
  const place = (id: string, role: Role | 'skip') => update({ ...mine, [id]: role },
    `${BY_ID[id].face}: ${role === 'skip' ? 'skipped' : ROLES[role].one}`);
  function takeOut(id: string) {
    const next = { ...mine };
    delete next[id];
    update(next, `${BY_ID[id].face} is back in the pile`);
  }
  function undo() {
    const last = past.at(-1);
    if (!last) return;
    setMine(last);
    setPast(p => p.slice(0, -1));
    setPicked('');
    setSaid('Undone');
    try { localStorage.setItem(SAVED, encode(last)); } catch { /* as above */ }
  }

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (looking || !now || e.metaKey || e.ctrlKey || e.altKey || e.repeat) return;
      const n = Number(e.key);
      if (e.key.length === 1 && n >= 1 && n <= 8) place(now, ROWS[n - 1]);
    };
    addEventListener('keydown', onKey);
    return () => removeEventListener('keydown', onKey);
  });

  if (looking && theirs) return <Theirs list={theirs} start={() => { setLooking(false); scrollTo({ top: 0, behavior: 'instant' }); }} />;

  const drop = (role?: Role) => ({
    onDragOver: (e: DragEvent) => e.preventDefault(),
    onDrop: (e: DragEvent) => {
      e.preventDefault();
      const id = e.dataTransfer.getData('text/plain');
      if (!ORDER.includes(id)) return;
      if (role) place(id, role); else takeOut(id);
    },
  });
  async function copy() {
    try { await navigator.clipboard.writeText(linkTo(mine)); setSaid('Link copied. Whoever opens it sees your list.'); }
    catch { setSaid('This browser blocks copying. Here is your link: ' + linkTo(mine)); }
  }
  async function picture() {
    setSaid('Drawing your list…');
    try {
      const url = URL.createObjectURL(await tierImage(mine));
      Object.assign(document.createElement('a'), { href: url, download: 'my-duality-tier-list.png' }).click();
      setTimeout(() => URL.revokeObjectURL(url), 10000);
      setSaid('Picture saved');
    } catch { setSaid('The picture could not be made in this browser'); }
  }

  const fights = compare(mine, OURS).apart.length;
  const argued = <button onClick={() => document.getElementById(friend ? 'friend-title' : 'argue-title')?.scrollIntoView()}>
    {friend ? 'Compare with your friend' : fights ? `We disagree on ${fights}` : 'We agree so far'} ↓</button>;

  return <>
    <section className="tiers yours" aria-labelledby="yours-title">
      <div className="yours-head">
        <h1 id="yours-title">Your tier list</h1>
        <p>{friend ? 'Sort at least five, then see where you and your friend split.' : 'Where would you put them? Sort at least five and we will argue about it.'}</p>
      </div>
      <div className="tiers-worlds" role="group" aria-label="Only sort one world">
        <button aria-pressed={!world} onClick={() => { setWorld(''); setPicked(''); }}>Everyone</button>
        {Object.entries(UNIVERSES).map(([key, u]) =>
          <button key={key} aria-pressed={world === key} onClick={() => { setWorld(world === key ? '' : key); setPicked(''); }}>{u.name}</button>)}
      </div>

      <div className={'yours-now' + (now ? '' : ' finished')}>
        {now ? <>
          <div className="yours-who">
            <img key={now} src={faceUrl(now)} alt="" />
            <div>
              <h2>{BY_ID[now].face}</h2>
              <p>{HOOK[now]} <small>{worldOf(now).name}</small></p>
            </div>
            <div className="yours-row">
              {mine[now] ? <button onClick={() => takeOut(now)}>Take out</button>
                : <button onClick={() => place(now, 'skip')}>I don’t know them</button>}
              <button disabled={!past.length} onClick={undo}>Undo</button>
              {done.length >= ENOUGH && argued}
            </div>
          </div>
          <div className="yours-pick" role="group" aria-label={`Where does ${BY_ID[now].face} go?`}>
            {ROWS.map((role, i) => <button key={role} data-role={role} aria-pressed={mine[now] === role} onClick={() => place(now, role)}>
              <kbd aria-hidden="true">{i + 1}</kbd>{ROLES[role].name}</button>)}
          </div>
        </> : <div className="yours-who"><div>
          <h2>{world && waiting.length ? `${UNIVERSES[world as keyof typeof UNIVERSES].name} is done` : 'Everyone has a place'}</h2>
          <p>{world && waiting.length ? 'Pick another world, or see how you compare below.' : 'Share it, or pick a face to move it.'}</p>
        </div>{done.length >= ENOUGH && <div className="yours-row">{argued}</div>}</div>}
      </div>

      <div className="tiers-list">
        {ROWS.map(role => <section key={role} data-role={role} {...drop(role)}>
          <h2>{ROLES[role].name}<small>{ROLES[role].line}</small></h2>
          <ul>{ORDER.filter(id => mine[id] === role).map(id => <li key={id} className={inWorld(id) ? '' : 'dim'}>
            <Face id={id} pressed={picked === id} onClick={() => setPicked(picked === id ? '' : id)} /></li>)}</ul>
        </section>)}
      </div>

      <div className="yours-share">
        <p><b>{done.length}</b> of {ORDER.length} sorted</p>
        <button className="yours-go" disabled={!done.length} onClick={copy}>Copy link to my list</button>
        <button className="yours-go" disabled={!done.length} onClick={picture}>Save as a picture</button>
        {!done.length ? <button className="yours-link" onClick={() => update({ ...OURS }, 'Started from our list')}>Start from our list and fix it</button>
          : <button className="yours-link" onClick={() => sure ? update({}, 'Cleared') : setSure(true)}>{sure ? 'Yes, clear everything' : 'Start over'}</button>}
        {!now && past.length > 0 && <button className="yours-link" onClick={undo}>Undo</button>}
        <span role="status">{said}</span>
      </div>

      {ORDER.some(id => !mine[id] || mine[id] === 'skip') && <div className="yours-pile" {...drop()}>
        <h2>Not sorted</h2>
        <ul>{ORDER.filter(id => (!mine[id] || mine[id] === 'skip') && inWorld(id)).map(id => <li key={id} className={mine[id] ? 'dim' : ''}>
          <Face id={id} pressed={now === id} onClick={() => setPicked(id)} /></li>)}</ul>
      </div>}
    </section>
    {friend && done.length >= ENOUGH && <Versus mine={mine} theirs={friend} />}
    {done.length >= ENOUGH && <Argue mine={mine} change={place} />}
  </>;
}
