import type { Character } from '../../types';
import { m } from '../build';

export const horikita: Character = {
  id: 'horikita', face: 'Suzune Horikita', mask: 'The perfectionist', universe: 'cote',
  intro: 'Suzune is a fiercely independent student chasing her older brother’s approval. She wants the top class for herself, yet quietly pays half the cost of saving a classmate from expulsion.',
  question: 'Is a goal worth reaching if you have to walk it alone?',
  wound: 'Her brother is the student council president, and she has never earned a single word of approval from him.',
  moments: [
    m('The free lunch', 'Season 1', 'face', [20, 10, 40, 10, 2], [0, -1, -1],
      'Class D has lost all its points. Horikita buys Ayanokoji lunch and says he now owes her a favor.',
      'She uses the meal to pull him into her plan for reaching Class A.',
      'Is a favor still a favor if you never offered it?'),
    m('Class A or nothing', 'Season 1, Ep. 2', 'mask', [5, 5, 80, 60, 4], [0, 0, 1],
      'Her brother Manabu tells her to drop out. Her low class would shame the family name.',
      'Horikita begs him to hear her out and swears she will still reach Class A.',
      'Do you chase someone\'s approval after they refuse you?'),
    m('Splitting the cost', 'Season 1', 'mask', [0, 85, 35, 40, 3], [1, 1, 2],
      'Ken Sudo\'s test score would get him expelled. The teacher wants 100,000 points to save him.',
      'Horikita pays half, insists it is for her own plan, and lets Ayanokoji take the credit.',
      'Is kindness less real when you disguise it?'),
    m('Refusing the deal', 'Season 1, Ep. 5', 'face', [10, 90, 70, 40, 3], [1, 1, 2],
      'Her brother runs Ken\'s hearing and she freezes in fear. Ayanokoji snaps her out of it, and the other class offers a compromise.',
      'She refuses it. Ken is not the one responsible, so he should not be punished.',
      'Is holding your ground right when a compromise is offered?'),
    m('Needing allies', 'Season 1', 'mask', [20, 60, 55, 40, 4], [0, 0, 1],
      'On the island exam she ends up fighting Ibuki, and sees she treated her classmates like Class C treats theirs.',
      'Beaten and sick, she admits to Ayanokoji that she needs allies.',
      'Can you be the best if you never ask for help?'),
  ],
};
