import type { Character } from '../../types';
import { m } from '../build';

export const lana: Character = {
  id: 'lana', face: 'Lana Lang', mask: 'The meteor orphan', universe: 'sv',
  question: 'How much of yourself can you protect before you stop trusting anyone?',
  wound: 'The meteors that killed her parents also gave her a town full of dangers, and the boy who always saves her never says why.',
  moments: [
    m('Quitting the squad', 'Season 1, Ep. 3', 'face', [0, 30, 20, 30, 2], [0, 0, 1],
      'Lana is the popular cheerleader, dating football star Whitney, in a town that sees her as its sweetheart.',
      'She quits cheerleading and takes a waitress job instead, to be something other than what people expect.',
      'Is it brave to leave a life that fits you?', 'Smallville'),
    m('Saving the Talon', 'Season 1, Ep. 13', 'face', [10, 55, 35, 25, 3], [1, 0, 1],
      'Her aunt Nell is selling the Talon, the coffee shop Lana loves, to Lex Luthor.',
      'Lana persuades Lex to restore it and takes over running it.',
      'Is it fair to lean on a rich friend to save what you love?', 'Smallville'),
    m('Learning to fight', 'Season 2, Ep. 19', 'mask', [15, 25, 60, 20, 3], [0, 0, 1],
      'A drunk frat boy throws Lana against the wall at the Talon. She laments that she cannot take care of herself.',
      'She starts martial arts training, and Lex helps her direct her anger at a punching bag.',
      'Is learning to fight empowerment or fear?', 'Smallville'),
    m('Lying to Chloe', 'Season 2, Ep. 23', 'face', [0, 10, 25, 20, 3], [-1, -1, -1],
      'Chloe teases Lana about attending Lex\'s wedding with Clark. Chloe saw the two of them kissing in the loft the night before.',
      'Lana says she and Clark are only going as friends.',
      'Is a white lie to a friend ever harmless?', 'Smallville'),
    m('Her prejudice', 'Season 3, Ep. 3', 'face', [5, 15, 55, 35, 3], [-1, -1, -1],
      'Jake, a student changed by meteor rock, nearly drowns Lana in the school pool before a mystery shooter kills him.',
      'She shows no sympathy for him, saying meteor freaks have attacked her and Chloe again and again.',
      'Can fear of what hurt you excuse writing off a whole group?', 'Smallville'),
    m('Leaving for Paris', 'Season 3, Ep. 22', 'face', [0, 15, 50, 70, 4], [0, 0, 0],
      'Clark has tried to tell Lana a secret he never says, and she has given up waiting. Lex has bought her a first-class ticket to Paris.',
      'She leaves Smallville for Paris, without ever hearing what Clark could not say.',
      'Is leaving a lie better than waiting for a truth?', 'Smallville'),
  ],
};
