import { decision, summarize, type Ratings } from '../modelV3';
import type { Role } from './roles';
import { HISTORIES, stepsIn } from './v3/histories';

/** A scene that never happened. It is rated on the same rubric as the real ones, see SCORING.md. */
type Guess = [title: string, text: string, ratings: Ratings, impact: number];

/**
 * One choice changed, and our guess at the rest. Everything before the choice stays as it was,
 * everything after it is replaced. tools/check-roles.mjs checks the scenes and that the scores allow the tier.
 */
export interface WhatIf {
  id: string;
  /** The real scene where the story splits. */
  at: string;
  /** Only for people with several versions: the one this belongs to. */
  version?: string;
  ask: string;
  /** When the scene's own words leave out what this choice needs. */
  setup?: string;
  did: string;
  instead: string;
  /** The changed choice first. */
  then: [Guess, Guess, Guess];
  role: Role;
  result: string;
  others: [name: string, line: string, id?: string][];
  /** What in the real story backs the guess, and the best reason to doubt it. */
  because: string;
  doubt: string;
}

export const WHAT_IFS: WhatIf[] = [
  {
    id: 'anakin', at: 'The Temple', ask: 'Anakin sides with Mace?',
    setup: 'Mace Windu has Palpatine beaten. Palpatine swears that only he can save Padmé from the death Anakin keeps foreseeing.',
    did: 'He saves Palpatine, and Mace dies.', instead: 'He lets Mace finish it.',
    then: [
      ['Palpatine dies', 'Mace strikes. Anakin does not stop him, though he believes he is giving up the only way to save Padmé.', [4, 4, 1, 4, 0, 4, 3, 4, 3, 1], 5],
      ['He tells the truth', 'The secret marriage comes out. He walks away from the Order to be with her.', [0, 1, 3, 3, 0, 4, 1, 4, 2, 0], 3],
      ['The twins have a father', 'There is no Vader and no Mustafar. He helps raise Luke and Leia.', [0, 3, 1, 4, 0, 4, 0, 3, 2, 0], 4],
    ],
    role: 'redeemed', result: 'He never becomes Vader. The Tusken camp and Dooku still happened, and he has to live with both.',
    others: [
      ['Palpatine', 'Dies before he can name himself Emperor.', 'palpatine'],
      ['Obi-Wan', 'Keeps his brother, and never has to hide on Tatooine.', 'obiwan'],
      ['Luke', 'Grows up with his sister and his parents.', 'luke'],
    ],
    because: 'Padmé dies after he turns and attacks her. His fear of losing her is what makes it happen.',
    doubt: 'He still sees her dying in his dreams. If he can murder a camp for his mother, one good choice may not cure that fear.',
  },
  {
    id: 'zuko', at: 'The crypt', ask: 'Zuko stays with Iroh?',
    did: 'He joins Azula, and Iroh is captured.', instead: 'He stands with his uncle.',
    then: [
      ['Four against Azula', 'He turns on his sister and fights beside Iroh, Aang and Katara.', [1, 3, 0, 4, 0, 4, 3, 4, 4, 0], 5],
      ['Out of the city', 'Ba Sing Se still falls, because the Dai Li already answer to Azula. He helps the others escape.', [1, 4, 0, 4, 0, 4, 4, 4, 3, 0], 4],
      ['An early teacher', 'He starts teaching Aang firebending long before the eclipse, with Iroh there to help.', [0, 3, 0, 4, 0, 4, 1, 4, 2, 0], 4],
    ],
    role: 'redeemed', result: 'He ends up in the same place, only sooner. He never betrays Iroh and never hires the assassin.',
    others: [
      ['Iroh', 'Never sits in a Fire Nation prison.', 'iroh'],
      ['Aang', 'May never be hit by the lightning that nearly kills him.', 'aang'],
      ['Katara', 'Was right to trust him in the crypt, so she has nothing to forgive.', 'katara'],
    ],
    because: 'He had already freed Appa and given up the hunt. In the crypt he was one step from changing.',
    doubt: 'Going home and hating it is what finally frees him from his father. Without that, he may always wonder what he gave up.',
  },
  {
    id: 'snape', at: 'The prophecy', ask: 'Snape says nothing?',
    did: 'He takes it straight to Voldemort.', instead: 'He keeps it to himself.',
    then: [
      ['He keeps quiet', 'He hears half a prophecy at a pub door and never repeats it.', [0, 3, 2, 1, 0, 4, 0, 2, 1, 0], 4],
      ['Still a Death Eater', 'Nobody he loves is being hunted, so he has no reason to leave. He stays.', [3, 0, 4, 0, 1, 4, 0, 4, 1, 3], 5],
      ['The other side from Lily', 'She is still fighting Voldemort. He is still fighting for him.', [4, 0, 4, 0, 1, 4, 0, 4, 1, 3], 5],
    ],
    role: 'villain', result: 'The better choice makes him a worse man. He never begs Dumbledore for help, so he never changes sides.',
    others: [
      ['Harry', 'Has no scar, and no prophecy sending Voldemort to his door.', 'harry'],
      ['Voldemort', 'Never loses his body in Godric’s Hollow, so the war does not stop in 1981.', 'voldemort'],
      ['Dumbledore', 'Never gets the spy he relied on most.', 'dumbledore'],
    ],
    because: 'In the real story he goes to Dumbledore only because Lily is in danger. Her husband and baby are an afterthought.',
    doubt: 'Lily was already in the Order and at risk. He might have changed sides for her later, prophecy or not.',
  },
  {
    id: 'peter', at: 'The thief', version: 'Raimi', ask: 'Peter stops the thief?',
    did: 'He steps aside, and Uncle Ben dies.', instead: 'He stops him.',
    then: [
      ['The thief is caught', 'He blocks the way and the police take the man. Uncle Ben drives Peter home.', [0, 2, 2, 3, 0, 4, 1, 3, 1, 0], 5],
      ['Back in the ring', 'He still wants money for a car to impress Mary Jane, so he keeps wrestling.', [1, 0, 4, 0, 0, 4, 0, 3, 0, 0], 4],
      ['A quiet life', 'His powers stay a secret and a side job. When there are sirens, he leaves it to the police.', [1, 0, 4, 1, 0, 4, 0, 3, 0, 0], 4],
    ],
    role: 'grey', result: 'He gets his uncle back, and the city never gets Spider-Man. He is happier, and does far less good.',
    others: [
      ['Uncle Ben', 'Lives.'],
      ['Aunt May', 'Never loses her husband or struggles alone to keep the house.'],
      ['The people on the train', 'Have nobody to stop it.'],
    ],
    because: 'At first he uses his powers to make money. Losing Ben is what makes him use them for other people.',
    doubt: 'Ben had already told him that great power brings great responsibility. With more time together, it might have sunk in.',
  },
  {
    id: 'lelouch', at: 'Zero Requiem', ask: 'Lelouch refuses to die?',
    did: 'He lets Suzaku kill him.', instead: 'He keeps the throne.',
    then: [
      ['He calls it off', 'He tells Suzaku the plan has changed. The whole world is still his.', [2, 0, 4, 1, 0, 4, 0, 4, 0, 4], 5],
      ['The executions', 'The rebels in his parade were on their way to die. To keep his grip, he goes through with it.', [4, 0, 4, 0, 1, 4, 0, 4, 0, 4], 5],
      ['Another Zero', 'Somebody else puts on the mask and rises against him. He crushes them.', [4, 0, 4, 0, 1, 4, 0, 4, 0, 4], 5],
    ],
    role: 'fallen', result: 'He becomes the tyrant he was only playing. All the hatred he gathered has nowhere to go.',
    others: [
      ['Nunnally', 'Never learns what he was planning. To her he is just a monster.'],
      ['Suzaku', 'Gave up his name for a plan that never happens.', 'suzaku'],
      ['Kallen', 'Is one of the prisoners in the parade.', 'kallen'],
    ],
    because: 'The peace works only because everyone’s hatred dies with him. Alive, he is one more emperor ruling by fear.',
    doubt: 'All he ever wanted was a gentler world for Nunnally. He might have given up the crown before killing his friends.',
  },
  {
    id: 'bruce', at: 'The Joker, again', version: 'DCAU', ask: 'Batman kills the Joker?',
    did: 'He takes him back to Arkham.', instead: 'He ends it for good.',
    then: [
      ['One death', 'The Joker is beaten and helpless. Batman kills him.', [4, 4, 1, 3, 2, 4, 1, 4, 3, 4], 5],
      ['The next one', 'Someone else escapes Arkham and people die. He has already broken the rule once.', [4, 3, 0, 3, 1, 4, 1, 4, 2, 4], 4],
      ['Order by force', 'He decides Gotham is safer when he makes the rules. Nobody gets to vote on it.', [3, 2, 1, 3, 0, 4, 0, 4, 1, 4], 5],
    ],
    role: 'antihero', result: 'Fewer people die at the Joker’s hands. Gotham gets a protector it has to be afraid of.',
    others: [
      ['The Joker', 'Never hurts anyone again. That part is real.', 'joker'],
      ['Jim Gordon', 'Has to hunt the man he trusted most.'],
      ['Harvey Dent', 'Can no longer count on Batman to bring him in alive.', 'harvey'],
    ],
    because: 'Justice League tells this story with Superman. In another world he kills Lex Luthor, and its heroes, Batman included, end up ruling by force.',
    doubt: 'That was another world’s Batman. Ours has more self-control than anyone in Gotham, and he might have stopped at one.',
  },
];

/** Both versions of one life, split at the choice and measured by the same model. */
export function split(w: WhatIf) {
  const real = stepsIn(w.id, w.version ?? '');
  const from = real.findIndex(t => t.scene.title === w.at);
  if (from < 0) throw new Error(`${w.id}: no scene called "${w.at}"`);
  const guesses = w.then.map(([title, text, ratings, impact]) => ({ title, text, reading: decision(ratings, impact) }));
  const readings = [...real.slice(0, from).map(t => t.reading), ...guesses.map(g => g.reading)];
  const was = w.version ? summarize(real.map(t => t.reading))! : HISTORIES[w.id].summary;
  const now = summarize(readings)!;
  return { real, from, guesses, readings, before: was.position, after: now.position, good: now.benefit - was.benefit };
}
