import type { Character } from '../../types';
import { m } from '../build';

export const jonathan: Character = {
  id: 'jonathan', face: 'Jonathan Kent', mask: 'The keeper', universe: 'sv',
  question: 'Is protecting a child from the world the same as controlling him?',
  wound: 'He lives by a farmer\'s pride and a father\'s fear, and the son he is protecting is becoming more than he can protect.',
  moments: [
    m('Refusing Lex', 'Season 1, Ep. 5', 'face', [0, 40, 40, 50, 3], [-1, 0, 1],
      'The farm is struggling. Lex offers to invest, while Martha balances the books and finds the news is not good.',
      'Jonathan refuses to accept Lex as an investor in the family farm.',
      'Is pride worth the risk of losing the family farm?', 'Smallville'),
    m('Saving Lex', 'Season 2, Ep. 7', 'face', [0, 95, 70, 40, 5], [2, 1, 2],
      'In 1989, the meteors have flipped the Kents\' truck. Jonathan hauls a toddler and a spaceship away until a stricken Lionel begs him to help his son.',
      'He picks up the unconscious Lex from the cornfield and rushes him to the hospital.',
      'Do you save the child of a man you will come to distrust?', 'Smallville'),
    m('Fake papers', 'Season 2, Ep. 7', 'mask', [50, 80, 80, 70, 4], [1, -1, 0],
      'Jonathan and Martha need a story to explain the new child to the authorities. Lionel Luthor produces fake adoption papers.',
      'He accepts Lionel\'s forged papers to keep Clark, though it puts the Kents in a Luthor\'s debt.',
      'Is breaking the law for a child ever just?', 'Smallville'),
    m('Asking for the helicopter', 'Season 2, Ep. 12', 'face', [0, 90, 60, 60, 3], [1, 1, 2],
      'Lex offered Jonathan a helicopter ride to Martha, and Jonathan bristled. Then news breaks that Lionel and Martha are hostages in Metropolis.',
      'With great difficulty, he asks Lex for the helicopter ride.',
      'Is swallowing your pride for family weakness or strength?', 'Smallville'),
    m('The deal with Jor-El', 'Season 3, Ep. 1', 'mask', [10, 80, 85, 90, 5], [1, -1, 0],
      'Clark has run to Metropolis on a red kryptonite ring, living as a thief. Jonathan will do anything to bring him home.',
      'He makes a deal with Jor-El to bring Clark back, and tells no one what it costs.',
      'Can you trade your son\'s future to save his present?', 'Smallville'),
    m('Breaking the secret', 'Season 3, Ep. 22', 'face', [0, 95, 80, 90, 5], [1, 1, 2],
      'Kara arrives to take Clark back to Jor-El. Jonathan\'s borrowed Kryptonian powers have harmed his health.',
      'Jonathan admits the bargain he made with Jor-El, years of silence ending at last.',
      'Is a hard truth owed to a son who cannot undo it?', 'Smallville'),
  ],
};
