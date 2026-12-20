import { BY_ID, UNIVERSES } from '../data/characters';
import { RANKS, type Profile, type RankKey } from '../model';
import { Portrait } from './Portrait';

export function Rankings({ order, profiles, onPick }: {
  order: Record<RankKey, string[]>;
  profiles: Record<string, Profile>;
  onPick: (id: string) => void;
}) {
  return (
    <section className="rankings" id="rankings" aria-label="Leaderboards">
      <h2>The leaderboards</h2>
      <div className="rgrid">
        {RANKS.map((r) => (
          <div key={r.key} className="rcard">
            <h3>{r.name}</h3>
            <p>{r.line}</p>
            <ol>
              {order[r.key].slice(0, 6).map((id, i) => {
                const c = BY_ID[id];
                return (
                  <li key={id}>
                    <button onClick={() => onPick(id)}>
                      <span className="rk">{i + 1}</span>
                      <Portrait id={id} className="sm" alt={false} />
                      <span className="rn"><b>{c.mask}</b><small style={{ color: UNIVERSES[c.universe].color }}>{c.face}</small></span>
                      <em>{Math.round(profiles[id][r.key] ?? 0)}</em>
                    </button>
                  </li>
                );
              })}
            </ol>
          </div>
        ))}
      </div>
    </section>
  );
}
