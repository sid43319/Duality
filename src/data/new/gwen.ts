import type { Character } from '../../types';
import { m } from '../build';

export const gwen: Character = {
  id: 'gwen', face: 'Gwen Stacy', mask: 'The anchor', universe: 'spider',
  question: 'Is staying for someone who needs you loyalty, or self-betrayal?',
  wound: 'The boy she loves keeps vanishing without a reason, and the boy who needs her keeps lying to her.',
  moments: [
    m('The Bugle photos', 'Season 1, Ep. 3', 'face', [10, 75, 30, 30, 2], [1, 1, 1],
      'Dr. Connors turns into the Lizard and Peter bolts from the lab. The next morning, his photos of the rampage are on the Bugle\'s front page.',
      'Gwen stays at Martha\'s side, then turns her back on Peter for cashing in on their mentor\'s worst night.',
      'Is it fair to judge someone when you can\'t see their reasons?'),
    m('Standing up to Flash', 'Season 1', 'face', [10, 90, 10, 20, 2], [1, 1, 2],
      'Flash Thompson has humiliated Peter in front of the whole school for years.',
      'Gwen steps between them and calls Flash out until he is the one who looks foolish.',
      'Is defending a friend worth becoming the next target?'),
    m('Confronting Harry', 'Season 1, Ep. 9', 'mask', [15, 95, 30, 40, 4], [1, 2, 2],
      'Harry is acing tests and football on Globulin Green, his father\'s secret formula, and turning angry and erratic.',
      'Gwen confronts him and begs him to stop. He shoves her away. She keeps trying.',
      'How far do you push a friend who doesn\'t want saving?'),
    m('The Thanksgiving kiss', 'Season 1, Ep. 13', 'face', [0, 35, 40, 45, 3], [1, 1, 1],
      'Hours after Venom uses her as bait against Spider-Man, she shares Thanksgiving dinner with Peter, Aunt May and her father.',
      'Done waiting, she kisses Peter goodbye and leaves without a word.',
      'Is risking a friendship for the truth brave or selfish?'),
    m('Not like this', 'Season 2, Ep. 13', 'face', [0, 75, 50, 50, 4], [1, 2, 2],
      'Peter tells her she is the one. But he is still with Liz, and Harry leans on her to stay clean.',
      'She stops their kiss until they have each ended things honestly with Liz and Harry.',
      'Do you owe honesty to the partner you\'re leaving first?'),
    m('The graveside', 'Season 2, Ep. 13', 'mask', [20, 90, 80, 90, 5], [0, -1, 1],
      'At Norman\'s funeral, Harry tells her she is the only thing keeping him off Globulin Green. He saw her messages asking to talk.',
      'She says it was nothing, glances at Peter, and walks away holding Harry\'s hand.',
      'Is staying with someone to save them love, or a lie?'),
  ],
};
