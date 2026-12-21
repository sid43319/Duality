import type { Character } from '../../types';
import { m } from '../build';

export const kushida: Character = {
  id: 'kushida', face: 'Kikyo Kushida', mask: 'The hidden self', universe: 'cote',
  question: 'Is a mask a lie, or a survival skill?',
  wound: 'She needs to be adored, and hates everyone who makes her work for it.',
  moments: [
    m('Everyone\'s friend', 'Season 1', 'face', [10, 50, 40, 50, 3], [1, 0, 0],
      'She is kind, smiling and approachable to everyone.',
      'She sets out to befriend every single student in her year.',
      'Is a kindness performed still a kindness?'),
    m('Off stage', 'Season 1', 'mask', [20, 0, 70, 40, 3], [0, 0, -1],
      'Alone where she thinks no one can see, she drops the act.',
      'She rages about the classmates she smiles at every day, and Ayanokoji overhears.',
      'Is the hidden self the real one?'),
    m('The threat', 'Season 1', 'mask', [60, 0, 50, 30, 3], [-2, -2, -2],
      'Ayanokoji has seen her tantrum, and her popularity depends on no one knowing.',
      'She plants his fingerprints as false evidence of assault, and smiles again once he promises silence.',
      'Is blackmail ever just self-defense?'),
    m('Her old class', 'Backstory', 'mask', [80, 5, 50, 60, 4], [-2, -2, -2],
      'In middle school, she was everyone\'s confidante.',
      'When her mask cracked, she exposed all their secrets and destroyed the class.',
      'Is revenge on people who trusted you ever justified?'),
    m('The leak', 'Year 2, Vol. 5', 'mask', [75, 5, 90, 80, 5], [-2, -2, -2],
      'Her true nature is exposed to the whole class, and expulsion looms.',
      'She spills every secret her classmates ever trusted her with.',
      'Does losing everything excuse taking everyone down with you?'),
    m('Horikita', 'Seasons 1–3', 'mask', [75, 5, 50, 40, 4], [-1, -2, -2],
      'Horikita went to her middle school and knows her past.',
      'Kushida schemes to get her expelled, even working with a rival class.',
      'How far would you go to bury a secret?'),
  ],
};
