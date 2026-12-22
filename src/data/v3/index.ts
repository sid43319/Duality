import type { Character } from '../../types';
import { decision, summarize } from '../../modelV3';
import { codeGeass, hostages } from './codeGeass';
import { starWars } from './starWars';

export const migrated = { cg: codeGeass, sw: starWars };

export function profileV3(character: Character) {
  const { universe, id } = character;
  if (universe !== 'cg' && universe !== 'sw') return null;
  const rows = migrated[universe][id];
  if (!rows) throw new Error('Missing v3 scores for ' + id);
  const scenes = character.moments.map((m, i) => ({ ...m, still: i + 1 }));
  const history: (typeof scenes[number] | typeof hostages)[] = [...scenes];
  if (id === 'lelouch') history.splice(-1, 0, hostages);
  // Kenobi precedes Rebels. Preserve each scene's original still index.
  if (id === 'anakin') {
    const index = history.findIndex(m => m.title === 'Not your failure');
    if (index < 0) throw new Error('Missing Kenobi scene');
    history.splice(history.findIndex(m => m.title === 'Malachor'), 0, ...history.splice(index, 1));
  }
  if (rows.length !== history.length || new Set(history.map(m => m.title)).size !== rows.length) {
    throw new Error('Incomplete or duplicate v3 history for ' + id);
  }
  const timeline = rows.map(([title, ratings, note], i) => {
    const scene = history[i];
    if (scene.title !== title || !note.trim()) throw new Error(id + ' mismatched scene: ' + title);
    return { scene, ratings, note, reading: decision(ratings, scene.impact) };
  });
  return { timeline, summary: summarize(timeline.map(t => t.reading)) };
}
