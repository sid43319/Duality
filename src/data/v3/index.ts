import type { Character } from '../../types';
import { decision, summarize } from '../../modelV3';
import { codeGeass, hostages } from './codeGeass';
import { starWars } from './starWars';
import { avatar } from './avatar';
import { bookSources, harryPotter } from './harryPotter';
import type { Scores } from './scores';

export const migrated: Partial<Record<Character['universe'], Scores>> = {
  cg: codeGeass, sw: starWars, atla: avatar, hp: harryPotter,
};

export function profileV3(character: Character) {
  const { universe, id } = character;
  const scores = migrated[universe];
  if (!scores) return null;
  const rows = scores[id];
  if (!rows) throw new Error('Missing v3 scores for ' + id);
  const scenes = character.moments.map((m, i) => ({
    ...m, still: i + 1, source: universe === 'hp' ? bookSources[m.title] ?? m.source : m.source,
  }));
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
  const readings = timeline.map(t => t.reading);
  const adaptations = new Map<string, typeof readings>();
  if (universe === 'hp') {
    for (const { scene, reading } of timeline) {
      const medium = scene.source?.match(/\((book|film)\)$/)?.[1] ?? 'unspecified';
      if (!adaptations.has(medium)) adaptations.set(medium, []);
      adaptations.get(medium)!.push(reading);
    }
  }
  const continuity = adaptations.size > 1 ? 'pooled' : 'single';
  const byMedium = Object.fromEntries([...adaptations].map(([key, group]) => [key, summarize(group)]));
  return { timeline, continuity, byMedium, summary: summarize(readings, continuity) };
}
