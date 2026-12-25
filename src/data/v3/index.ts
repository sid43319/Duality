import type { Character } from '../../types';
import { decision } from '../../modelV3';
import { selectScenes } from './revisions';
import { codeGeass, hostages } from './codeGeass';
import { starWars } from './starWars';
import { xmen } from './xmen';
import { avatar } from './avatar';
import { daredevil } from './daredevil';
import { batman } from './batman';
import { spiderMan } from './spiderMan';
import { smallville } from './smallville';
import { classroom } from './classroom';
import { bookSources, harryPotter } from './harryPotter';
import type { Scores } from './scores';

import { memberships, summarizeTimelines } from './continuities';

export const migrated: Record<Character['universe'], Scores> = {
  xmen,
  cg: codeGeass, sw: starWars, atla: avatar, hp: harryPotter, dd: daredevil,
  bat: batman, spider: spiderMan, sv: smallville, cote: classroom,
};

/** Scenes whose numbered picture shows something else, or that have none. No picture is better than a wrong one. A title two people share needs the id in front. */
const WRONG_STILL = new Set(['The graveside', 'The hotel', 'The prison rig', 'Facing Yon Rha',
  'Moira’s memories', 'Giving memories back', 'Turning on Apocalypse',
  'The library', 'selina/The trap', 'The apple', 'The fire', 'Burning the forest', 'The café']);

export type XTimeline = 'original' | 'revised';
export function profileV3(character: Character, branch: XTimeline = 'original') {
  const { universe, id } = character;
  const scores = migrated[universe];
  const rows = scores[id];
  if (!rows) throw new Error('Missing v3 scores for ' + id);
  const scenes = character.moments.map((m, i) => ({
    ...m, still: WRONG_STILL.has(m.title) || WRONG_STILL.has(`${id}/${m.title}`) ? undefined : i + 1, source: universe === 'hp' ? bookSources[m.title] ?? m.source : m.source,
  }));
  const history = selectScenes(id, scenes);
  // Place flashbacks at the time of the decision, retaining their display stills.
  if (id === 'jonathan') history.unshift(...history.splice(1, 2));
  if (id === 'kushida') {
    history.unshift(...history.splice(3, 1));
    history.push(...history.splice(4, 1));
  }
  // The hats belong to book five, after Rita Skeeter in book four.
  if (id === 'hermione') history.unshift(...history.splice(1, 1));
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
    return { scene, ratings, note, continuities: memberships(id, title, universe), reading: decision(ratings, scene.impact) };
  });
  // Filter before scoring. Still numbers always refer to the full editorial list.
  const selected = universe === 'xmen'
    ? timeline.filter(t => t.continuities.includes(branch)).map(t => ({ ...t, continuities: [branch] }))
    : timeline;
  return { timeline: selected, ...summarizeTimelines(selected) };
}
