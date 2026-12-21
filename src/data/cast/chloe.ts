import type { Character } from '../../types';
import { m } from '../build';

export const chloe: Character = {
  id: 'chloe', face: 'Chloe Sullivan', mask: 'The Torch editor', universe: 'sv',
  question: 'When does chasing the truth become stealing someone else\'s?',
  wound: 'She keeps finding the biggest story of her life in the one boy who will never let her print it.',
  moments: [
    m('The Wall of Weird', 'Season 1, Ep. 1', 'face', [0, 60, 10, 10, 3], [1, 0, 1],
      'Chloe edits the school paper, the Torch, and has pinned up every strange event since the meteor shower on what she calls the Wall of Weird.',
      'She shows Clark the wall and keeps digging for the pattern behind it.',
      'Is curiosity a duty or a way of invading people?', 'Smallville'),
    m('Looking for his mother', 'Season 2, Ep. 7', 'mask', [20, 35, 20, 45, 4], [-1, -1, 0],
      'Wanting to help, Chloe posts Clark\'s adoption details on adoption websites. A woman answers, claiming to be his mother.',
      'Clark is furious. She tells him she knows where her own mother is, but her mother does not care.',
      'Is helping someone without asking really helping?', 'Smallville'),
    m('Dating Ian', 'Season 2, Ep. 9', 'face', [0, 5, 30, 35, 2], [-1, -1, -1],
      'Clark warns Chloe and Lana that Ian, a charming overachiever, is secretly dating them both.',
      'Chloe accuses Clark of jealousy and keeps dating Ian until the truth lands.',
      'Do you owe a friend the benefit of the doubt?', 'Smallville'),
    m('Quitting the Planet', 'Season 3, Ep. 3', 'face', [10, 70, 85, 70, 4], [0, 0, 1],
      'Chloe writes a column for Lionel Luthor\'s Daily Planet. Her friendship with Clark matters more, so she hands in her resignation.',
      'Lionel threatens her father\'s new job and promotion, and she leaves trapped.',
      'Can you walk away from a powerful man who holds your family?', 'Smallville'),
    m('In over her head', 'Season 3, Ep. 7', 'mask', [10, 55, 40, 50, 4], [1, 0, 1],
      'Chloe has been building a file on Lionel Luthor. Lex finds out and warns her she is in over her head.',
      'She refuses to tell him why and keeps investigating.',
      'Is it brave to dig alone, or reckless?', 'Smallville'),
    m('Choosing Lex', 'Season 3, Ep. 21', 'mask', [10, 80, 70, 60, 4], [1, 0, 1],
      'Lionel and Morgan Edge killed Lex\'s parents, and the taped confession is erased. Chloe says she cannot get away from Lionel by herself.',
      'She tells Lex everything and agrees to help him take Lionel down, trusting him to protect her.',
      'Is trusting a Luthor wise when you have no one else?', 'Smallville'),
  ],
};
