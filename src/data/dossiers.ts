import { codeGeassAvatar } from './dossiers/codeGeassAvatar';
import { heroes } from './dossiers/heroes';
import { more } from './dossiers/more';
import { schools } from './dossiers/schools';
import { smallvilleXmen, xmenRevised } from './dossiers/smallvilleXmen';
import { starWars } from './dossiers/starWars';
import { HISTORIES, xTimeline } from './v3/histories';

/** Asked of the whole cast, so pages can compare people. `they` is he, she or they, and so on. */
export const QUESTIONS = {
  die: (w: Words) => `Risk ${w.their} life for someone?`,
  kill: () => 'Kill someone?',
  spare: () => 'Spare an enemy?',
  betray: () => 'Betray a friend?',
  lie: (w: Words) => `Lie to someone who trusts ${w.them}?`,
  innocent: () => 'Hurt innocent people?',
};
export type Question = keyof typeof QUESTIONS;
export type Answer = 'Yes' | 'No' | 'Once';

/**
 * The quick-read profile, in plain words about the story. Scores stay with the scenes.
 * tools/check-roles.mjs checks that every scene and person named here exists.
 */
export interface Dossier {
  she?: true;
  /** Two or three sentences for someone who has never heard of them. */
  who: string;
  facts: [label: string, value: string][];
  /** What they are remembered for, in story order. */
  known: ['+' | '-', text: string, scene?: string][];
  /** Answered only from things they really did. A key from QUESTIONS, or a question only this person gets. */
  would: [ask: string, answer: Answer, why: string, scene: string][];
  turning: [scene: string, line: string];
  people: [id: string, line: string][];
  like: [id: string, why: string][];
  /** The best argument each way. */
  defence: string;
  charge: string;
}

export const DOSSIERS: Record<string, Dossier> = { ...starWars, ...codeGeassAvatar, ...heroes, ...schools, ...smallvilleXmen };
if (xTimeline === 'revised') for (const [id, change] of Object.entries(xmenRevised)) DOSSIERS[id] = { ...DOSSIERS[id], ...change };

export const THEY = { they: 'they', them: 'them', their: 'their', self: 'themselves' };
export type Words = typeof THEY;
export const wordsFor = (id: string): Words => DOSSIERS[id].she
  ? { they: 'she', them: 'her', their: 'her', self: 'herself' }
  : { they: 'he', them: 'him', their: 'his', self: 'himself' };
export const asked = (ask: string, words: Words) =>
  Object.hasOwn(QUESTIONS, ask) ? QUESTIONS[ask as Question](words) : ask;
/** What a character does when a shared question comes up, or undefined if their scenes never settle it. */
export const answerOf = (id: string, q: Question): Dossier['would'][number] | undefined => {
  const own = DOSSIERS[id].would.find(([ask]) => ask === q);
  if (own) return own;
  const extra = more[q].find(([who]) => who === id);
  // The other X-Men timeline drops some scenes, and their answers go with them.
  return extra && HISTORIES[id].timeline.some(t => t.scene.title === extra[3]) ? [q, extra[1], extra[2], extra[3]] : undefined;
};
