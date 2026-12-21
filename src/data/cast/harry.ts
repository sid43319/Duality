import type { Character } from '../../types';
import { m } from '../build';

export const harry: Character = {
  id: 'harry', face: 'Harry Potter', mask: 'The Horcrux', universe: 'hp',
  question: 'Is mercy a weakness, or the one thing the Dark Lord could never copy?',
  wound: 'He was marked as a baby by a killer, and has never been sure how much of that killer lives in him.',
  moments: [
    m('Sparing Pettigrew', 'Prisoner of Azkaban', 'face', [0, 80, 40, 40, 4], [1, 0, 2],
      'Sirius and Lupin pin down Peter Pettigrew, the man who betrayed Harry\'s parents, and raise their wands to kill him.',
      'Harry stops them, saying his father would not have wanted his friends turned into killers.',
      'Is mercy for the guilty a gift to them or to yourself?', 'Prisoner of Azkaban (book)'),
    m('Sectumsempra', 'Half-Blood Prince', 'mask', [90, 0, 30, 45, 4], [-2, -2, -2],
      'Harry finds a spell scrawled in a borrowed potions book and has no idea what it does. Draco draws his wand on him in the bathroom.',
      'Harry fires the unknown curse. Draco collapses bleeding badly and Snape barely saves him.',
      'Does not knowing what a spell does make the harm any smaller?', 'Half-Blood Prince (film)'),
    m('Imperius in Gringotts', 'Deathly Hallows', 'mask', [55, 70, 60, 10, 3], [1, -1, 0],
      'Harry needs into the Lestrange vault to get a Horcrux. The goblin Bogrod stands in the way.',
      'Harry casts the Imperius Curse and makes Bogrod take them down into the vault.',
      'Can a forbidden curse be forgiven when the cause is good?', 'Deathly Hallows Part 2 (film)'),
    m('Crucio on Amycus', 'Deathly Hallows', 'mask', [85, 55, 55, 20, 3], [-1, -2, -1],
      'Amycus Carrow spits in Professor McGonagall\'s face in front of Harry. Bellatrix once told him the curse works only if you really mean it.',
      'Harry casts the Cruciatus Curse on Amycus and means it.',
      'How much anger is allowed before righteous becomes cruel?', 'Deathly Hallows (book)'),
    m('Into the forest', 'Deathly Hallows', 'face', [0, 100, 85, 100, 5], [2, 1, 2],
      'Harry learns a piece of Voldemort lives in him, and that Voldemort must kill him before Nagini can be destroyed.',
      'He walks unarmed into the Forbidden Forest and lets Voldemort strike him down.',
      'Does willing sacrifice make a death a choice or a duty?', 'Deathly Hallows Part 2 (film)'),
    m('Snapping the wand', 'Final scene', 'face', [0, 85, 10, 30, 3], [1, 1, 2],
      'Harry now holds the Elder Wand, the most powerful wand in the world, and nobody left alive can challenge him for it.',
      'He snaps it and lets the pieces fall into the ravine below the castle.',
      'Is refusing power the same as being able to handle it?', 'Deathly Hallows Part 2 (film)'),
  ],
};
