import type { Character } from '../../types';
import { m } from '../build';

export const shirley: Character = {
  id: 'shirley', face: 'Shirley Fenette', mask: 'The witness', universe: 'cg',
  intro: 'Shirley is a cheerful student in love with her classmate Lelouch. Even as she grieves her father, she puts herself in danger to protect the boy she has reason to blame.',
  question: 'Is there anything love should not forgive?',
  wound: 'Her father was buried alive at Narita by a landslide Zero set off, and Zero was the boy she loved.',
  moments: [
    m('Her father\'s death', 'Season 1, Ep. 12', 'face', [5, 60, 85, 90, 3], [1, 1, 2],
      'A cheerful swimmer with a crush on Lelouch, she learns her father died in the Narita landslide Zero caused.',
      'She runs to Lelouch in the rain, begs him to save her, and kisses him.',
      'Can you love someone without knowing who they really are?'),
    m('Zero\'s face', 'Season 1, Ep. 13', 'mask', [80, 90, 90, 85, 5], [0, -2, 0],
      'Suzaku forces Zero to eject. Shirley finds him unconscious and takes his gun to avenge her father. The mask falls away. It is Lelouch.',
      'When Villetta arrives to capture and expose him, Shirley shoots Villetta to protect his secret.',
      'Is shooting someone to save the man who killed your father ever right?'),
    m('Refusing Mao', 'Season 1, Ep. 14', 'face', [20, 80, 85, 60, 3], [1, 1, 2],
      'Racked with guilt, she is found by Mao, a mind reader who feeds her fear and urges her to kill Lelouch.',
      'She aims at Lelouch, then lowers the gun and refuses to kill him.',
      'Is choosing love over vengeance weakness or courage?'),
    m('Forgiving him', 'Season 2, Ep. 12–13', 'mask', [0, 95, 40, 70, 5], [2, 1, 2],
      'Jeremiah\'s Geass Canceler restores every memory Lelouch and the Emperor erased: Narita, Villetta, the wipe, and who Zero is.',
      'She forgives Lelouch, urges a bitter Suzaku to forgive him too, and resolves to stand beside him.',
      'Is forgiving a killer grace, or a betrayal of his victims?'),
    m('Falling again', 'Season 2, Ep. 13', 'mask', [5, 100, 100, 100, 5], [1, 2, 2],
      'Searching for Lelouch to help him, she lets slip to Rolo that she knows who Nunnally is. Afraid of losing Lelouch, Rolo shoots her.',
      'Dying, she tells Lelouch that even knowing everything, she fell in love with him again, every time.',
      'Does love that survives every truth redeem the person loved?'),
  ],
};
