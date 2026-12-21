import type { Character } from '../../types';
import { m } from '../build';

export const mace: Character = {
  id: 'mace', face: 'Mace Windu', mask: 'Vaapad', universe: 'sw',
  intro: 'Mace is a stern Jedi Master who guards the Republic and its laws. When he believes its leader controls the courts, he\'s willing to kill him without a trial.',
  question: 'When the law cannot stop a monster, is it right to break the law?',
  wound: 'He built a lightsaber style that rides the edge of the dark side, and spent his life trusting it would never swallow him.',
  moments: [
    m('Too old to train', 'Episode I', 'face', [5, 75, 30, 15, 2], [-1, 1, 0],
      'Qui-Gon asks the Council to let him train Anakin. Mace senses fear in the boy and says he is too old.',
      'He backs the Council\'s refusal, and Qui-Gon takes the boy on regardless.',
      'Can a wise council be wrong to refuse a child?'),
    m('Jango Fett', 'Episode II', 'face', [85, 60, 60, 30, 3], [1, 0, 0],
      'Jedi are dying in the Geonosis arena. Jango Fett fights back with rockets and blasters, with his young son Boba watching.',
      'Mace cuts off Jango\'s head with his lightsaber in front of Boba.',
      'Is a necessary kill still a cruelty if a child sees it?'),
    m('Not a Master', 'Revenge of the Sith', 'face', [5, 55, 45, 20, 3], [-1, 0, -1],
      'Palpatine places Anakin on the Council as his own representative. The Council cannot refuse the Chancellor.',
      'He allows the seat but refuses Anakin the rank of Master, and Anakin storms out humiliated.',
      'Is it fair to punish a man for who appointed him?'),
    m('Spy on the Chancellor', 'Revenge of the Sith', 'mask', [30, 60, 55, 35, 3], [0, -1, -1],
      'The Council fears Palpatine is holding on to emergency power. Anakin is his friend and has his trust.',
      'Mace asks Anakin to report on the Chancellor\'s dealings, which Anakin calls spying.',
      'Can you ask a friend to spy on someone he trusts?'),
    m('Too dangerous to live', 'Revenge of the Sith', 'mask', [85, 70, 65, 100, 5], [1, -1, 0],
      'Mace has disarmed Palpatine and arrested him. Anakin begs him to let the Chancellor stand trial.',
      'He chooses to execute him because he is too dangerous to leave alive, and Anakin cuts off his hand.',
      'When the law cannot hold a tyrant, should you just kill him?'),
  ],
};
