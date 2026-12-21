import { useEffect, useMemo, useRef, useState, type CSSProperties, type MouseEvent, type PointerEvent } from 'react';
import { BY_ID, CHARACTERS, UNIVERSES, firstName } from '../data/characters';
import { TIE_KINDS, WEBS, type Tie, type TieKind } from '../data/webs';
import { verdict, type Profile } from '../model';
import type { UniverseId } from '../types';
import { Emblem } from './Emblems';
import { Backdrop } from './Theme';
import { Portrait, initials, useArt } from './Portrait';

/* ───────── Worlds: one relationship web per universe (#/worlds, #/world/<u>) ───────── */

const VIEWS = ['Web', 'Relationships', 'Characters'] as const;
const W = 1000, H = 640;
const U_IDS = Object.keys(UNIVERSES) as UniverseId[];

type Focus = { t: 'node'; id: string } | { t: 'tie'; i: number } | null;
interface Pt { x: number; y: number }
interface Edge { tie: Tie; i: number; d: string; mid: Pt }

const radius = (id: string) => (BY_ID[id].spotlight ? 60 : 44);
/** How light someone stands overall, 0 dark .. 100 light: clean hands and selfless ends. */
const lightness = (p: Profile) => Math.round((100 - p.pos.x + p.pos.y) / 2);
/** The tie as a sentence, its subject first: 'Obi-Wan trained him'. */
const said = (t: Tie) => `${firstName(BY_ID[t.a])} ${t.label}`;

/** Hand-placed centres, with anyone unplaced spread on a ring around the middle. */
function layout(u: UniverseId, ids: string[]): Record<string, Pt> {
  const at = WEBS[u].at;
  const loose = ids.filter((id) => !at[id]);
  const out: Record<string, Pt> = {};
  for (const id of ids) if (at[id]) out[id] = { x: at[id][0], y: at[id][1] };
  loose.forEach((id, k) => {
    const a = -Math.PI / 2 + (k / loose.length) * Math.PI * 2 + 0.4;
    out[id] = { x: W / 2 + Math.cos(a) * 360, y: H / 2 + Math.sin(a) * 230 };
  });
  return out;
}

/** Gently curved edges; two ties between the same pair bow away from each other. */
function edges(ties: Tie[], pos: Record<string, Pt>): Edge[] {
  const key = (t: Tie) => [t.a, t.b].sort().join('|');
  const groups = new Map<string, number[]>();
  ties.forEach((t, i) => groups.set(key(t), [...(groups.get(key(t)) ?? []), i]));
  return ties.map((tie, i) => {
    const [s, e] = [tie.a, tie.b].sort().map((id) => pos[id]);
    const g = groups.get(key(tie))!;
    const dx = e.x - s.x, dy = e.y - s.y;
    const m = { x: (s.x + e.x) / 2, y: (s.y + e.y) / 2 };
    // A lone tie bows away from the middle of the field, where the busiest faces sit.
    const out = Math.sign(-dy * (m.x - W / 2) + dx * (m.y - H / 2)) || 1;
    const bend = g.length === 1 ? 0.09 * out : (g.indexOf(i) - (g.length - 1) / 2) * 0.3;
    const c = { x: m.x - dy * bend, y: m.y + dx * bend };
    const mid = { x: 0.25 * s.x + 0.5 * c.x + 0.25 * e.x, y: 0.25 * s.y + 0.5 * c.y + 0.25 * e.y };
    return { tie, i, d: `M${s.x},${s.y} Q${c.x},${c.y} ${e.x},${e.y}`, mid };
  });
}

export function Webs({ u, profiles }: { u: UniverseId; profiles: Record<string, Profile> }) {
  const uni = UNIVERSES[u];
  const web = WEBS[u];
  const cast = useMemo(() => CHARACTERS.filter((c) => c.universe === u), [u]);
  const ids = useMemo(() => cast.map((c) => c.id), [cast]);
  const ties = useMemo(() => web.ties.filter((t) => BY_ID[t.a] && BY_ID[t.b]), [web]);
  const pos = useMemo(() => layout(u, ids), [u, ids]);
  const lines = useMemo(() => edges(ties, pos), [ties, pos]);

  const [view, setView] = useState<typeof VIEWS[number]>('Web');
  const tabs = useRef<HTMLDivElement>(null);
  const [hov, setHov] = useState<Focus>(null);
  const [pin, setPin] = useState<Focus>(null);
  const focus = hov ?? pin;
  const pointer = useRef('mouse');
  const panel = useRef<HTMLElement>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') { setPin(null); setHov(null); } };
    addEventListener('keydown', onKey);
    return () => removeEventListener('keydown', onKey);
  }, []);

  const tieOn = (t: Tie, i: number) =>
    !focus || (focus.t === 'tie' ? focus.i === i : t.a === focus.id || t.b === focus.id);
  const lit = useMemo(() => {
    if (!focus) return null;
    if (focus.t === 'tie') return new Set([ties[focus.i].a, ties[focus.i].b]);
    return new Set([focus.id, ...ties.flatMap((t) => (t.a === focus.id ? [t.b] : t.b === focus.id ? [t.a] : []))]);
  }, [focus, ties]);

  const hover = (f: Focus) => (e: PointerEvent) => { if (e.pointerType === 'mouse') setHov(f); };
  const choose = (next: Focus) => {
    setPin(next);
    if (next && matchMedia('(max-width: 979px)').matches) {
      requestAnimationFrame(() => panel.current?.scrollIntoView({ block: 'nearest' }));
    }
  };
  const showTie = (i: number) => choose(pin?.t === 'tie' && pin.i === i ? null : { t: 'tie', i });
  // A mouse click on a face opens the profile. A tap first selects; tapping the same face again opens it.
  const nodeClick = (id: string) => (e: MouseEvent) => {
    if (pointer.current !== 'mouse' && !(pin?.t === 'node' && pin.id === id)) {
      e.preventDefault();
      choose({ t: 'node', id });
    }
  };

  const kinds = [...new Set(ties.map((t) => t.kind))] as TieKind[];

  return (
    <div className="wb" style={{ '--c': uni.color } as CSSProperties}>

      <nav className="wb-picker wrap" aria-label="Universes">
        <a href="#worlds">← All worlds</a>
        <select aria-label="Switch world" value={u} onChange={e => { location.hash = '/world/' + e.target.value; }}>
          {U_IDS.map(k => <option key={k} value={k}>{UNIVERSES[k].name}</option>)}
        </select>
      </nav>

      <Backdrop u={u} strength={0.7}>
        <div className="wrap">
          <div className="wb-head">
            <h1><Emblem u={u} size={26} /> {uni.name}</h1>
            <p><span className="wb-medium">{uni.medium}</span> {web.blurb}</p>
          </div>
          <div className="wb-views" role="tablist" aria-label="Explore this world" ref={tabs}>
            {VIEWS.map((label, i) => (
              <button key={label} id={'view-' + label} role="tab" aria-selected={view === label}
                aria-controls="wb-content" tabIndex={view === label ? 0 : -1}
                onClick={() => { setView(label); setHov(null); }}
                onKeyDown={e => {
                  const target = { ArrowRight: (i + 1) % VIEWS.length, ArrowLeft: (i + VIEWS.length - 1) % VIEWS.length,
                    Home: 0, End: VIEWS.length - 1 }[e.key];
                  if (target === undefined) return;
                  e.preventDefault();
                  const tab = tabs.current?.querySelectorAll('button')[target];
                  tab?.focus();
                  tab?.click();
                }}>
                {label}{i > 0 && <span>{i === 1 ? ties.length : ids.length}</span>}
              </button>
            ))}
          </div>
          <div className="wb-stage" id="wb-content" role="tabpanel" aria-labelledby={'view-' + view}>
            {view === 'Web' ? (
              <div className="wb-web">
                {ids.length ? (
                  <svg className={`wb-svg${focus ? ' focused' : ''}`} viewBox={`0 0 ${W} ${H}`} role="group"
                    aria-label={`Relationship web for ${uni.name}`} onPointerDown={(e) => { pointer.current = e.pointerType; }}>
                    <rect className="wb-bgclick" width={W} height={H} fill="transparent" onClick={() => setPin(null)} />
                    <g className="wb-edges">
                      {lines.map(({ tie, i, d }) => (
                        <g key={i} className={`wb-edge k-${tie.kind}${tieOn(tie, i) ? '' : ' off'}${focus && tieOn(tie, i) ? ' on' : ''}`}
                          style={{ '--e': TIE_KINDS[tie.kind].color } as CSSProperties}
                          onPointerEnter={hover({ t: 'tie', i })} onPointerLeave={hover(null)}
                          onClick={(e) => { e.stopPropagation(); showTie(i); }}>
                          <path className="line" d={d} />
                          <path className="hit" d={d} />
                        </g>
                      ))}
                    </g>
                    <g className="wb-nodes">
                      {ids.map((id) => (
                        <Node key={id} id={id} at={pos[id]} profile={profiles[id]} dim={!!lit && !lit.has(id)}
                          on={focus?.t === 'node' && focus.id === id}
                          onEnter={hover({ t: 'node', id })} onLeave={hover(null)} onClick={nodeClick(id)}
                          onFocus={() => setHov({ t: 'node', id })} onBlur={() => setHov(null)} />
                      ))}
                    </g>
                    <g className="wb-labels" aria-hidden>
                      {focus && lines.filter(({ tie, i }) => tieOn(tie, i)).map(({ tie, i, mid }) => (
                        <text key={i} x={mid.x} y={mid.y} style={{ '--e': TIE_KINDS[tie.kind].color } as CSSProperties}>{tie.label}</text>
                      ))}
                    </g>
                  </svg>
                ) : <p className="wb-empty">This world's characters are on their way.</p>}
                <Legend kinds={kinds} />
              </div>
            ) : view === 'Relationships' ? (
              <section className="wb-list" aria-label="All relationships">
                <ul>
                  {ties.map((t, i) => (
                    <li key={i}>
                      <button type="button" aria-pressed={pin?.t === 'tie' && pin.i === i} onClick={() => showTie(i)}
                        style={{ '--e': TIE_KINDS[t.kind].color } as CSSProperties}>
                        <span className="pair">
                          <Portrait id={t.a} className="sm" alt={false} />
                          <Portrait id={t.b} className="sm" alt={false} />
                        </span>
                        <span className="txt">
                          <b>{BY_ID[t.a].face} <i aria-hidden>·</i> {BY_ID[t.b].face}</b>
                          <span><em className="kind">{TIE_KINDS[t.kind].name}</em> {said(t)}</span>
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>
              </section>
            ) : (
              <div className="wb-list wb-cast">
                <ul>
                  {cast.map(c => {
                    const selected = pin?.t === 'node' && pin.id === c.id;
                    return (
                      <li key={c.id}>
                        <button aria-pressed={selected} onClick={() => choose(selected ? null : { t: 'node', id: c.id })}>
                          <Portrait id={c.id} alt={false} />
                          <span className="txt"><b>{c.face}</b><span>{c.mask}</span></span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            )}
            <aside className="wb-panel" ref={panel} aria-live="polite">
              {focus?.t === 'node' ? <NodeCard id={focus.id} profile={profiles[focus.id]} ties={ties} onTie={(i) => showTie(i)} />
                : focus?.t === 'tie' ? <TieCard tie={ties[focus.i]} />
                : view !== 'Web' ? <div className="wb-card intro">
                  <span className="wb-kicker">{uni.name}</span>
                  <h3>{view === 'Characters' ? 'Choose a character' : 'Choose a relationship'}</h3>
                  <p>{view === 'Characters' ? 'See their verdict and who shaped their story.' : 'Read the moment that defined their connection.'}</p>
                </div> : <Overview u={u} count={ids.length} ties={ties.length} />}
            </aside>
          </div>
        </div>
      </Backdrop>
    </div>
  );
}

interface NodeProps {
  id: string; at: Pt; profile: Profile; dim: boolean; on: boolean;
  onEnter: (e: PointerEvent) => void; onLeave: (e: PointerEvent) => void; onClick: (e: MouseEvent) => void;
  onFocus: () => void; onBlur: () => void;
}

/** A face in a ring: the bone share of the ring is how light they stand, the red share how dark. */
function Node({ id, at, profile, dim, on, onEnter, onLeave, onClick, onFocus, onBlur }: NodeProps) {
  const c = BY_ID[id];
  const url = useArt(id, 'face');
  const r = radius(id), R = r + 7, C = 2 * Math.PI * R;
  const L = lightness(profile);
  const col = UNIVERSES[c.universe].color;
  return (
    <a href={`#/${id}`} className={`wb-node${dim ? ' dim' : ''}${on ? ' on' : ''}${c.spotlight ? ' star' : ''}`}
      aria-label={`${c.face}: ${profile.archetype.name}, ${L}% light. Open profile.`}
      onPointerEnter={onEnter} onPointerLeave={onLeave} onClick={onClick} onFocus={onFocus} onBlur={onBlur}>
      <g transform={`translate(${at.x} ${at.y})`}>
      <circle className="halo" r={R + 10} />
      <circle className="ring dark" r={R} />
      <circle className="ring light" r={R} strokeDasharray={`${(C * L) / 100} ${C}`} transform="rotate(-90)" />
      <clipPath id={`wb-clip-${id}`}><circle r={r} /></clipPath>
      <circle r={r} fill="#15151b" />
      {url
        ? <image href={url} x={-r} y={-r} width={2 * r} height={2 * r} preserveAspectRatio="xMidYMin slice" clipPath={`url(#wb-clip-${id})`} />
        : <text className="mono" y={r * 0.22} style={{ fill: col }} fontSize={r * 0.7}>{initials(c.face)}</text>}
      {c.spotlight && (
        <g className="badge" transform={`translate(${R * 0.72} ${-R * 0.72})`}>
          <circle r="13" style={{ fill: col }} />
          <path d="M0,-7.5 2.2,-2.3 7.8,-2.3 3.3,1.2 5,6.6 0,3.4 -5,6.6 -3.3,1.2 -7.8,-2.3 -2.2,-2.3Z" fill="#0b0b0f" />
        </g>
      )}
      <text className="nm full" y={R + 28}>{c.face}</text>
      <text className="nm short" y={R + 44}>{firstName(c)}</text>
      </g>
    </a>
  );
}

function Legend({ kinds }: { kinds: TieKind[] }) {
  return (
    <div className="wb-legend" aria-label="How to read the web">
      <ul className="kinds">
        {kinds.map((k) => (
          <li key={k} style={{ '--e': TIE_KINDS[k].color } as CSSProperties}>
            <svg width="26" height="8" aria-hidden><line x1="1" y1="4" x2="25" y2="4" className={TIE_KINDS[k].dark ? 'dash' : ''} /></svg>
            {TIE_KINDS[k].name}
          </li>
        ))}
      </ul>
      <p className="keys">
        <span><svg width="22" height="22" viewBox="-11 -11 22 22" aria-hidden><circle r="8" className="lg-dark" /><circle r="8" className="lg-light" strokeDasharray="32 60" transform="rotate(-90)" /></svg>Ring: bone is how light they stand, red how dark</span>
        <span><svg width="22" height="22" viewBox="-11 -11 22 22" aria-hidden><circle r="9" fill="var(--c)" /><path d="M0,-5.5 1.6,-1.7 5.7,-1.7 2.4,.9 3.6,4.8 0,2.5 -3.6,4.8 -2.4,.9 -5.7,-1.7 -1.6,-1.7Z" fill="#0b0b0f" /></svg>Spotlight character</span>
        <span className="dashed">Dashed lines are the dark ties</span>
      </p>
    </div>
  );
}

function Overview({ u, count, ties }: { u: UniverseId; count: number; ties: number }) {
  const uni = UNIVERSES[u];
  return (
    <div className="wb-card intro">
      <span className="wb-kicker">{uni.sub}</span>
      <h3>{count} {count === 1 ? 'character' : 'characters'}, {ties} {ties === 1 ? 'tie' : 'ties'}</h3>
      <ol className="how">
        <li><b>Hover or tap a face</b> to light up everyone they are tied to and read who they are.</li>
        <li><b>Hover or tap a line</b> for the relationship and the moment that defines it.</li>
        <li><b>Click a face</b> (or tap it twice) to open their full profile.</li>
      </ol>
      <p className="fine">Some ties depend on the telling. Those name the films, shows or books they come from.</p>
    </div>
  );
}

function NodeCard({ id, profile, ties, onTie }: { id: string; profile: Profile; ties: Tie[]; onTie: (i: number) => void }) {
  const c = BY_ID[id];
  const L = lightness(profile);
  const mine = ties.map((t, i) => ({ t, i })).filter(({ t }) => t.a === id || t.b === id);
  return (
    <div className="wb-card">
      <div className="who">
        <Portrait id={id} className="lg" alt={false} />
        <div>
          <h3>{c.face}</h3>
          <p className="mask">Also {c.mask}</p>
        </div>
      </div>
      <p className="arch"><b>{profile.archetype.name}</b> {profile.archetype.line}</p>
      <div className="meter" role="img" aria-label={`${L}% light, ${100 - L}% dark`}>
        <i style={{ width: `${L}%` }} />
        <span>{L}% light</span><span>{100 - L}% dark</span>
      </div>
      <p className="verdict">{verdict(c, profile)}</p>
      {mine.length > 0 && (
        <ul className="ties">
          {mine.map(({ t, i }) => {
            const other = t.a === id ? t.b : t.a;
            return (
              <li key={i}>
                <button type="button" onClick={() => onTie(i)} style={{ '--e': TIE_KINDS[t.kind].color } as CSSProperties}>
                  <i className="dot" />
                  <span><b>{BY_ID[other].face}</b> {said(t)}</span>
                </button>
              </li>
            );
          })}
        </ul>
      )}
      <a className="btn red wb-open" href={`#/${id}`}>Open {firstName(c)}'s profile</a>
    </div>
  );
}

function TieCard({ tie }: { tie: Tie }) {
  const k = TIE_KINDS[tie.kind];
  const a = BY_ID[tie.a], b = BY_ID[tie.b];
  return (
    <div className="wb-card tie" style={{ '--e': k.color } as CSSProperties}>
      <span className="kind-chip">{k.name}</span>
      <div className="pair">
        <a href={`#/${a.id}`}><Portrait id={a.id} className="lg" alt={false} /><span>{a.face}</span></a>
        <svg className="arrow" viewBox="0 0 40 12" aria-hidden><path d="M2 6H36M30 1l6 5-6 5" /></svg>
        <a href={`#/${b.id}`}><Portrait id={b.id} className="lg" alt={false} /><span>{b.face}</span></a>
      </div>
      <h3>{said(tie)}</h3>
      <p>{tie.text}</p>
      {tie.ver && <p className="ver">From {tie.ver}</p>}
    </div>
  );
}
