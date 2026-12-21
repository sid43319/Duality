import type { Character } from '../../types';
import { m } from '../build';

export const obiwan: Character = {
  id: 'obiwan', face: 'Obi-Wan Kenobi', mask: 'Ben Kenobi', universe: 'sw',
  question: 'Can you keep faith with your duty and the people you love at the same time?',
  wound: 'He promised his dying master he would raise the Chosen One, and watched that boy, his brother, become the Empire\'s monster.',
  moments: [
    m('The promise', 'Episode I', 'face', [5, 85, 75, 60, 4], [0, 1, 2],
      'Qui-Gon dies in his arms on Naboo, begging him to train Anakin. The Council doubts the boy, and so does Obi-Wan.',
      'He gives his word and takes on a Padawan he never chose.',
      'Should a promise to the dying outweigh your own judgment?'),
    m('Deception', 'The Clone Wars, S4', 'mask', [45, 85, 40, 45, 3], [1, -1, -1],
      'To stop a plot against the Chancellor, the Council fakes his death so he can go undercover as a bounty hunter.',
      'He lets Anakin grieve at his funeral and keeps the lie going behind a stolen face.',
      'Is it right to break a friend\'s heart to save a leader?'),
    m('Satine', 'The Clone Wars, S5', 'face', [5, 60, 90, 95, 3], [0, 2, 2],
      'Long ago he chose the Order over Duchess Satine. Now Maul runs her through in front of him for revenge.',
      'He holds her as she dies and refuses to let Maul\'s hatred become his own.',
      'Is refusing to avenge someone you love strength or betrayal?'),
    m('Mustafar', 'Episode III', 'face', [60, 70, 80, 100, 5], [-2, 0, 0],
      'Anakin has slaughtered the Jedi and choked Padme. After a long duel, Obi-Wan takes his legs and his arm.',
      'He cannot kill his brother, so he leaves him burning on the riverbank and walks away.',
      'Is sparing someone mercy if you leave them to suffer?'),
    m('Certain point of view', 'Episodes IV & VI', 'mask', [35, 75, 40, 60, 4], [1, -1, -1],
      'For nineteen years he has watched over Luke as a desert hermit called Ben.',
      'He tells Luke that Vader murdered his father. Years later he calls it true from a certain point of view.',
      'Can a lie be true from a certain point of view?'),
    m('Struck down', 'Episode IV', 'face', [0, 100, 60, 100, 5], [2, 1, 2],
      'Vader corners him on the Death Star while Luke and his friends race for the Falcon.',
      'He smiles, raises his lightsaber, and lets Vader strike him down.',
      'Is choosing to die the same as giving up?'),
  ],
};
