import { useCallback, useEffect, useMemo, useRef, useState, type CSSProperties } from 'react';
import { BY_ID, CHARACTERS, UNIVERSES } from '../data/characters';
import { SCENARIOS, type QuizOption, type Scenario } from '../data/quiz';
import { AXES, LENS_INFO, LEVELS, archetypeOf, fingerprint, level, lensVerdict, tierOf, type AxisKey, type Point, type Profile } from '../model';
import type { Character, Lens, Moment } from '../types';
import { Backdrop } from './Theme';
import { MoralMap } from './MoralMap';
import { Portrait, initials, useArt, useImg } from './Portrait';

interface Opt extends QuizOption { canon: boolean }
interface Round { s: Scenario; c: Character; m: Moment; n: number; opts: Opt[] }

const shuffle = <T,>(a: T[]) => {
  const b = [...a];
  for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; }
  return b;
};

/** Scenarios whose character and moment exist, each with its three options in a fresh random order. */
function deal(): Round[] {
  return SCENARIOS.flatMap((s) => {
    const c = BY_ID[s.id];
    const n = c ? c.moments.findIndex((m) => m.title === s.moment) : -1;
    if (!c || n < 0) return [];
    const m = c.moments[n];
    const canon: Opt = { text: s.canon, means: m.means, ends: m.ends, cost: m.cost, canon: true };
    return [{ s, c, m, n, opts: shuffle([canon, ...s.alts.map((a) => ({ ...a, canon: false }))]) }];
  });
}

const clamp = (v: number) => Math.max(0, Math.min(100, v));
const mean = (xs: number[]) => (xs.length ? xs.reduce((a, b) => a + b, 0) / xs.length : 0);
const light = (p: Point) => (100 - p.x + p.y) / 2;

type Axis5 = Exclude<AxisKey, 'contested'>;
/** The five traits a quiz can measure (nobody argues about you yet), with their weight in the match. */
const STATS: { key: Axis5; w: number }[] = [
  { key: 'ruthless', w: 2 },
  { key: 'selfless', w: 2 },
  { key: 'defensible', w: 1 },
  { key: 'split', w: 0.5 },
  { key: 'tragedy', w: 1 },
];
const AXIS = Object.fromEntries(AXES.map((a) => [a.key, a])) as Record<AxisKey, (typeof AXES)[number]>;
/** Trait questions, asked of you rather than of them. */
const YOU_ASK: Record<Axis5, string> = {
  ruthless: 'How far you will go',
  selfless: 'Who it is all for',
  defensible: 'Whether your worst calls hold up',
  split: 'How much your choices swing',
  tragedy: 'How much your choices cost you',
};

function score(rounds: Round[], picks: number[], profiles: Record<string, Profile>) {
  const chosen = picks.map((k, i) => ({ ...rounds[i].opts[k], pressure: rounds[i].m.pressure }));
  const pos = { x: mean(chosen.map((o) => o.means)), y: mean(chosen.map((o) => o.ends)) };
  const sins = chosen.filter((o) => o.means >= 50);
  const justification = sins.length ? clamp(mean(sins.map((o) => 0.65 * o.ends + 0.35 * o.pressure))) : null;
  const k = Math.min(3, Math.floor(chosen.length / 2));
  const cen = (os: typeof chosen) => ({ x: mean(os.map((o) => o.means)), y: mean(os.map((o) => o.ends)) });
  const drift = k ? light(cen(chosen.slice(-k))) - light(cen(chosen.slice(0, k))) : 0;
  const f: Record<Axis5, number> = {
    ruthless: pos.x,
    selfless: pos.y,
    defensible: justification ?? 100,
    split: clamp(Math.sqrt(mean(chosen.map((o) => (o.means - pos.x) ** 2 + (o.ends - pos.y) ** 2)))),
    tragedy: clamp(mean(chosen.map((o) => 0.55 * o.cost + 0.45 * o.pressure))),
  };
  const W = STATS.reduce((a, s) => a + s.w, 0);
  const matches = Object.values(profiles)
    .map((p) => {
      const g = fingerprint(p);
      const d = Math.sqrt(STATS.reduce((a, s) => a + s.w * (f[s.key] - g[s.key]) ** 2, 0) / W);
      return { id: p.id, match: Math.round(Math.max(0, 100 - d * 1.6)) };
    })
    .sort((a, b) => b.match - a.match)
    .slice(0, 3);
  const canon = chosen.filter((o) => o.canon).length;
  const hits = chosen.map((o) => o.canon);
  return { pos, f, justification, drift, archetype: archetypeOf(pos, drift), matches, canon, hits, total: chosen.length };
}

function yourVerdict(r: ReturnType<typeof score>): string {
  const { x, y } = r.pos;
  const hands = x < 30 ? 'You keep clean hands' : x < 40 ? 'You mostly keep clean hands' : x < 50 ? 'You bend the rules' : x < 70 ? 'You get your hands dirty' : 'You will do almost anything';
  const motive = y >= 70 ? 'for other people' : y >= 50 ? 'mostly for others' : y >= 30 ? 'mostly for yourself' : 'for yourself alone';
  const arc = r.drift >= 18 ? ', and you finished lighter than you started' : r.drift <= -18 ? ', and you finished darker than you started' : '';
  const j = r.justification;
  const defend = j === null ? 'You never truly crossed the line.'
    : j >= 60 ? 'When you did cross the line, you had a case.'
    : j >= 40 ? 'Your darkest calls would split the room.'
    : 'Your darkest calls are hard to defend.';
  const canon = r.canon / r.total;
  const fate = canon >= 0.67 ? ' Fiction would recognise you: you mostly chose what they chose.'
    : canon <= 0.25 ? ' You rewrote almost every story you walked into.' : '';
  return `${hands}, ${motive}${arc}. ${defend}${fate}`;
}

/** The archetype's one-liner, told to you. */
const YOU_LINE: Record<string, string> = {
  Predator: 'Ruthless, and only ever for yourself.',
  Redeemed: 'You ended far lighter than you began.',
  Fallen: 'You began in the light and walked out of it.',
  'Dirty hands': 'You use harmful methods to help others.',
  Guardian: 'You hold the line, mostly clean.',
  'Tragic villain': 'You do harm, and it harms you back.',
  Drifter: 'You look after yourself with relatively little harm to others.',
};

const JUDGE: Record<'util' | 'duty' | 'virtue', string> = { util: 'Outcomes', duty: 'Duty', virtue: 'Character' };
const tone = (v: Lens) => (v > 0 ? 'up' : v < 0 ? 'down' : 'mid');

/* ───────── Pieces ───────── */

/** A small split portrait: the face self on the left in bone, the mask self on the right in red. */
function SplitTile({ id }: { id: string }) {
  const c = BY_ID[id];
  const face = useArt(id, 'heroFace');
  const mask = useArt(id, 'heroMask');
  return (
    <div className="qz-tile" style={{ '--c': UNIVERSES[c.universe].color } as CSSProperties}>
      {face ? (
        <>
          <img className="l" src={face} alt="" draggable={false} />
          <img className={`r${mask && mask !== face ? ' own' : ''}`} src={mask ?? face} alt="" draggable={false} />
        </>
      ) : <span className="mono">{initials(c.face)}</span>}
    </div>
  );
}

/** Tier letter for a trait score. */
function Tier({ v }: { v: number }) {
  const t = tierOf(v);
  return <span className={`qz-tier t-${t}`} aria-label={`Tier ${t}`}>{t}</span>;
}

/** Five blocks, one per level word: you light up to your level. */
function Steps({ k, v }: { k: Axis5; v: number }) {
  const at = 'DCBAS'.indexOf(tierOf(v));
  return (
    <div className="qz-steps5" aria-hidden>
      {LEVELS[k].map((w, i) => <i key={w} className={i < at ? 'on' : i === at ? 'on at' : ''} title={w} />)}
    </div>
  );
}

/* ───────── One scene ───────── */

function Scene({ r, idx, total, pick, onPick, onNext }: {
  r: Round; idx: number; total: number; pick: number | null; onPick: (k: number) => void; onNext: () => void;
}) {
  const still = useImg(`moments/${r.c.id}-${r.n + 1}`, `characters/${r.c.id}`);
  const u = UNIVERSES[r.c.universe];
  const who = r.c.face;
  const done = pick !== null;
  const matched = done && r.opts[pick].canon;
  const reveal = useRef<HTMLDivElement>(null);
  useEffect(() => { if (done) reveal.current?.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); }, [done]);
  return (
    <div className={`qz-stage${still ? ' has-still' : ''}`} style={{ '--c': u.color } as CSSProperties}>
      {still && <img key={still} className="qz-still" src={still} alt="" />}
      <div className="qz-bg"><Backdrop u={r.c.universe} strength={0.7} /></div>
      <div className="qz-bars" aria-hidden />
      <div className="qz-scene" key={idx}>
        <div className="qz-meta">
          <span className="qz-u">{u.name}</span>
          <span className="qz-when">{r.m.when}</span>
          <span className="qz-num">Scene {idx + 1} of {total}</span>
        </div>
        <div className="qz-who">
          <Portrait id={r.c.id} className="qz-who-face" />
          <div>
            <small>You are</small>
            <h2 className="qz-h">{who}</h2>
          </div>
        </div>
        <p className="qz-setup">{r.s.you}</p>
        <p className="qz-q">{r.m.q}</p>
        <div className="qz-opts" role="group" aria-label="Your choice">
          {r.opts.map((o, k) => {
            const state = !done ? '' : k === pick ? (o.canon ? ' picked canon' : ' picked') : o.canon ? ' canon' : ' faded';
            return (
              <button key={k} className={`qz-opt${state}`} disabled={done} onClick={() => onPick(k)} aria-pressed={k === pick}>
                <span className="qz-key">{k + 1}</span>
                <span className="qz-opt-text">{o.text}</span>
                {done && o.canon && <i className="qz-tag">What {who} did</i>}
                {done && k === pick && !o.canon && <i className="qz-tag you">Your call</i>}
              </button>
            );
          })}
        </div>
        {done && (
          <div className={`qz-reveal ${matched ? 'hit' : 'miss'}`} aria-live="polite" ref={reveal}>
            <div className="qz-banner">
              <span className="qz-mark" aria-hidden>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                  {matched ? <path d="M5 12.5l4.5 4.5L19 7.5" /> : <path d="M6 4v6a4 4 0 0 0 4 4h8M14 10l4 4-4 4M6 20v-3" />}
                </svg>
              </span>
              <div>
                <strong>{matched ? 'You matched' : 'You chose differently'}</strong>
                <span>{matched ? `You made the same call as ${who}.` : `${who} took another road.`}</span>
              </div>
            </div>
            <div className="qz-canon">
              <small>What {who} did</small>
              <p>{r.m.choice}</p>
            </div>
            <div className="qz-judges-wrap">
              <small>Three readings of the original choice</small>
              <div className="qz-judges">
                {(Object.keys(JUDGE) as (keyof typeof JUDGE)[]).map((k) => (
                  <span key={k} className={`qz-judge ${tone(r.m[k])}`} title={LENS_INFO[k].ask}>
                    <small>{JUDGE[k]}</small>{lensVerdict(r.m[k])}
                  </span>
                ))}
              </div>
            </div>
            <button className="btn red qz-next" onClick={onNext}>
              {idx + 1 === total ? 'See who you are' : 'Next scene'} <kbd>Enter</kbd>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

/* ───────── Results ───────── */

function Results({ res, profiles, open, restart }: {
  res: ReturnType<typeof score>; profiles: Record<string, Profile>; open: (id: string) => void; restart: () => void;
}) {
  const [copied, setCopied] = useState(false);
  const top = res.matches[0];
  const topC = BY_ID[top.id];
  const topP = profiles[top.id];
  const visible = useMemo(() => new Set(Object.keys(profiles)), [profiles]);
  // Same geometry as the full-size MoralMap (1600 x 900 viewBox).
  const left = ((90 + (res.pos.x / 100) * 1440) / 1600) * 100;
  const topPct = ((820 - (res.pos.y / 100) * 760) / 900) * 100;

  // On narrow screens the map scrolls sideways: start it centred on your dot.
  const scroller = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = scroller.current;
    if (el && el.scrollWidth > el.clientWidth) el.scrollLeft = (left / 100) * el.scrollWidth - el.clientWidth / 2;
  }, [left]);

  const share = async () => {
    const text = `I'm a ${res.archetype.name} on Duality: ${level('ruthless', res.f.ruthless)}, ${level('selfless', res.f.selfless)}. Closest soul: ${topC.face} (${top.match}% match).`;
    try { await navigator.clipboard.writeText(`${text} ${location.origin}${location.pathname}#/quiz`); setCopied(true); setTimeout(() => setCopied(false), 1800); } catch { /* clipboard blocked */ }
  };

  return (
    <div className="qz-results">
      <Backdrop u={topC.universe} strength={0.6}>
        <section className="qz-card" style={{ '--c': UNIVERSES[topC.universe].color } as CSSProperties}>
          <div className="qz-card-main">
            <small className="qz-kicker">Your moral file</small>
            <p className="qz-arch-lbl">Your archetype</p>
            <h1 className="qz-arch">{res.archetype.name}</h1>
            <p className="qz-line">{YOU_LINE[res.archetype.name] ?? res.archetype.line}</p>
            <p className="qz-sum">{yourVerdict(res)}</p>

            <div className="qz-traits-head">
              <h2>Your traits</h2>
              <span className="qz-legend">Tier <b>S</b> is the strongest, <b>D</b> the faintest</span>
            </div>
            <ul className="qz-traits">
              {STATS.map(({ key }) => {
                const v = res.f[key];
                const none = key === 'defensible' && res.justification === null;
                return (
                  <li key={key} className="qz-trait">
                    <div className="qz-trait-name">
                      <span>{AXIS[key].name}</span>
                      <small>{YOU_ASK[key]}</small>
                    </div>
                    <div className="qz-trait-val">
                      <b>{level(key, v)}</b>
                      <Tier v={v} />
                    </div>
                    <div className="qz-trait-meter">
                      <Steps k={key} v={v} />
                      <span className="qz-ends"><small>{none ? 'You never crossed the line' : AXIS[key].lo}</small>{!none && <small>{AXIS[key].hi}</small>}</span>
                    </div>
                  </li>
                );
              })}
            </ul>
            <div className="qz-canonrow">
              <span className="qz-canon-lbl">Same call as canon</span>
              <span className="qz-pips" aria-hidden>{res.hits.map((h, i) => <i key={i} className={h ? 'on' : ''} />)}</span>
              <b>{res.canon} of {res.total} scenes</b>
            </div>
          </div>

          <div className="qz-twin">
            <small className="qz-kicker">You are most like</small>
            <a href={`#/${top.id}`} className="qz-twin-top">
              <span className="qz-twin-art"><SplitTile id={top.id} /></span>
              <span className="qz-twin-pct"><b>{top.match}%</b> match</span>
              <span className="qz-twin-name">
                <b>{topC.face}</b>
                <em>{topC.mask}</em>
              </span>
              <span className="qz-twin-arch">{topP.archetype.name} · {UNIVERSES[topC.universe].name}</span>
              <span className="qz-twin-go">Read their story →</span>
            </a>
            <small className="qz-kicker dim">Also close</small>
            <ol className="qz-more">
              {res.matches.slice(1).map((m) => (
                <li key={m.id}>
                  <a href={`#/${m.id}`}>
                    <Portrait id={m.id} className="md" />
                    <span><b>{BY_ID[m.id].face}</b><em>{profiles[m.id].archetype.name}</em></span>
                    <strong>{m.match}%</strong>
                  </a>
                </li>
              ))}
            </ol>
          </div>
        </section>
      </Backdrop>

      <section className="qz-mapsec wrap">
        <h2>Where you stand</h2>
        <p className="qz-mapnote">Your dot among the whole cast. The highlighted path is {topC.face}'s story, your closest match.</p>
        <div className="qz-mapscroll" ref={scroller}>
          <div className="qz-mapwrap">
            <MoralMap profiles={profiles} visible={visible} focus={top.id} onPick={open} />
            <div className="qz-you" style={{ left: `${left}%`, top: `${topPct}%` }} aria-label={`You: ${level('ruthless', res.pos.x)}, ${level('selfless', res.pos.y)}`}>
              <span>YOU</span>
            </div>
          </div>
        </div>
        <div className="qz-actions">
          <button className="btn red" onClick={restart}>Take it again</button>
          <button className="btn" onClick={share}>{copied ? 'Copied' : 'Copy my result'}</button>
          <a className="btn" href="#map">Back to the map</a>
        </div>
      </section>
    </div>
  );
}

/* ───────── The quiz ───────── */

/** Enough split portraits to tile the intro wall, cast first then repeated. */
const WALL = Array.from({ length: 32 }, (_, i) => CHARACTERS[(i * 7) % CHARACTERS.length].id);

export function Quiz({ profiles, open }: { profiles: Record<string, Profile>; open: (id: string) => void }) {
  const [rounds, setRounds] = useState<Round[]>(deal);
  const [phase, setPhase] = useState<'intro' | 'play' | 'done'>('intro');
  const [i, setI] = useState(0);
  const [picks, setPicks] = useState<number[]>([]);
  const total = rounds.length;
  const pick = picks[i] ?? null;

  const start = useCallback(() => { setPhase('play'); setI(0); setPicks([]); scrollTo({ top: 0 }); }, []);
  const restart = useCallback(() => { setRounds(deal()); setPhase('intro'); setI(0); setPicks([]); scrollTo({ top: 0 }); }, []);
  const choose = useCallback((k: number) => setPicks((p) => (p[i] !== undefined ? p : Object.assign([...p], { [i]: k }))), [i]);
  const next = useCallback(() => {
    if (i + 1 >= total) setPhase('done'); else setI(i + 1);
    scrollTo({ top: 0 });
  }, [i, total]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (phase === 'intro' && e.key === 'Enter') { e.preventDefault(); start(); }
      if (phase !== 'play') return;
      if (pick === null && ['1', '2', '3'].includes(e.key)) choose(Number(e.key) - 1);
      else if (pick !== null && e.key === 'Enter') { e.preventDefault(); next(); }
    };
    addEventListener('keydown', onKey);
    return () => removeEventListener('keydown', onKey);
  }, [phase, pick, start, choose, next]);

  const res = useMemo(() => (phase === 'done' ? score(rounds, picks, profiles) : null), [phase, rounds, picks, profiles]);

  return (
    <div className="quiz">
      <header className="qz-top">
        <a className="brand sm" href="#/"><span>DUAL</span><span>ITY</span></a>
        {phase === 'play' ? (
          <div className="qz-prog" role="progressbar" aria-valuemin={0} aria-valuemax={total} aria-valuenow={i + (pick === null ? 0 : 1)} aria-label="Progress">
            {rounds.map((_, k) => (
              <i key={k} className={k < i || (k === i && pick !== null) ? (rounds[k].opts[picks[k]]?.canon ? 'hit' : 'done') : k === i ? 'now' : ''} />
            ))}
          </div>
        ) : <span className="qz-title">The Duality test</span>}
        {phase === 'play' && <span className="qz-count">{i + 1}/{total}</span>}
        <a className="qz-exit" href="#/">Exit</a>
      </header>

      {phase === 'intro' && (
        <section className="qz-intro">
          <div className="qz-wall" aria-hidden>
            {WALL.map((id, k) => <SplitTile key={k} id={id} />)}
          </div>
          <div className="qz-intro-body">
            <small className="qz-kicker">The Duality test</small>
            <h1>Which split soul<br />are <em>you</em>?</h1>
            <p>Stand where they stood. Choose one of three roads. One is what really happened; you only find out which after you choose.</p>
            <ol className="qz-facts">
              <li><b>{total}</b><span>scenes from fiction's hardest choices</span></li>
              <li><b>3</b><span>roads each, one of them canon</span></li>
              <li><b>1</b><span>moral file: archetype, traits and your closest match</span></li>
            </ol>
            <button className="btn red qz-start" onClick={start} autoFocus>Begin <kbd>Enter</kbd></button>
            <p className="qz-fine">Keys: <kbd>1</kbd> <kbd>2</kbd> <kbd>3</kbd> to choose, <kbd>Enter</kbd> to continue.</p>
          </div>
        </section>
      )}

      {phase === 'play' && rounds[i] && (
        <Scene r={rounds[i]} idx={i} total={total} pick={pick} onPick={choose} onNext={next} />
      )}

      {phase === 'done' && res && <Results res={res} profiles={profiles} open={open} restart={restart} />}
    </div>
  );
}
