import type { Character } from '../../types';
import { m } from '../build';

export const luke: Character = {
  id: 'luke', face: 'Luke Skywalker', mask: 'Vader\'s son', universe: 'sw',
  question: 'If the worst man alive is your father, how much hope do you owe him?',
  wound: 'A farm boy raised on a lie, who learns his hero was killed by his own father and that the same darkness is in him.',
  moments: [
    m('Leaving the farm', 'Episode IV', 'face', [5, 70, 55, 85, 3], [1, 0, 1],
      'Stormtroopers have killed his aunt and uncle on Tatooine. Obi-Wan offers to take him to Alderaan.',
      'He turns his back on the only home he knew and chooses to train as a Jedi.',
      'Does grief make a good reason to follow a stranger?'),
    m('Leaving Dagobah', 'Episode V', 'face', [20, 80, 70, 75, 4], [-1, -1, 1],
      'Luke senses Han and Leia are in trouble. Yoda and Obi-Wan warn him that leaving before his training is finished may doom them all.',
      'He leaves anyway to save his friends, unfinished, and walks into Vader\'s trap.',
      'Do you save your friends if it risks everything?'),
    m('Let go', 'Episode V', 'face', [10, 5, 90, 100, 5], [-1, 1, 2],
      'Vader has cut off his hand and told him he is his father. He offers to rule the galaxy together.',
      'Luke lets go and falls into the abyss instead of joining his father.',
      'Is death better than serving a father who became a monster?'),
    m('Surrender', 'Episode VI', 'face', [0, 90, 40, 80, 4], [1, 1, 2],
      'On Endor, Luke senses Vader nearby and tells Leia he believes there is still good in him.',
      'He surrenders to the Empire and lets himself be taken to Vader, hoping to turn him.',
      'Would you give yourself up to save the one who hurt you?'),
    m('Rage', 'Episode VI', 'mask', [90, 5, 85, 70, 5], [-1, -2, -2],
      'Vader senses Leia is Luke\'s sister and threatens to turn her. The Emperor goads Luke to hate.',
      'Luke attacks in a blind rage and cuts off Vader\'s hand, then sees his own mechanical one.',
      'How close was Luke to becoming his father?'),
    m('I am a Jedi', 'Episode VI', 'face', [0, 80, 90, 100, 5], [1, 1, 2],
      'The Emperor has Luke at his mercy and urges him to kill Vader and take his place at his side.',
      'Luke throws away his lightsaber and refuses, even if it means the Emperor kills him.',
      'Is refusing to kill the bravest choice or the most foolish?'),
  ],
};
