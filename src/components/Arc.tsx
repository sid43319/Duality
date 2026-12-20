import { CHARACTERS, UNIVERSES } from '../data/characters';
import { verdict, type Profile } from '../model';
import { Portrait } from './Portrait';

/** Keep the map readable while making the underlying choices available by keyboard or touch. */
export function StoryDetails({ period, visible, selected, select, profiles }: {
  period: string;
  visible: Set<string>;
  selected: string;
  select: (id: string) => void;
  profiles: Record<string, Profile>;
}) {
  const cast = CHARACTERS.filter((c) => visible.has(c.id));
  const c = cast.find((q) => q.id === selected) ?? cast[0];
  if (!c) return <p className="map-empty">Choose a world above to see its characters.</p>;
  const active = period === 'Whole story' ? -1 : period === 'First choice' ? 0 : c.moments.length - 1;
  const pos = active < 0 ? profiles[c.id].pos : profiles[c.id].arc[active];
  const u = UNIVERSES[c.universe];
  return (
    <details className="map-story">
      <summary>Explore the choices behind the map</summary>
      <div className="map-subject">
        <Portrait id={c.id} className="md" alt={false} />
        <label>Character
          <select value={c.id} onChange={(e) => select(e.target.value)}>
            {cast.map((q) => <option key={q.id} value={q.id}>{q.face}</option>)}
          </select>
        </label>
        <span>{u.name} · {u.medium}</span>
        <a href={`#/${c.id}`}>Open full profile →</a>
      </div>
      <p><strong>{active < 0 ? 'Weighted average' : c.moments[active].title}</strong> · Harm {pos.x.toFixed(1)} · Acting for others {pos.y.toFixed(1)}</p>
      {active < 0 && <p>{verdict(c, profiles[c.id])}</p>}
      <p className="map-note">Both axes run from 0 to 100. Drifters score below 50 on both. A choice can land there even when the character’s whole story averages out elsewhere.</p>
      <ol>
        {c.moments.map((m, i) => (
          <li key={i} aria-current={active === i ? "step" : undefined}>
            <small className={m.side}>{m.side === 'face' ? 'Face' : 'Mask'} · {m.when}</small>
            <b>{m.title}</b>
            <p>{m.choice}</p>
            <small>Harm {m.means} · For others {m.ends} · Weight {m.impact}/5</small>
          </li>
        ))}
      </ol>
    </details>
  );
}
