import type { Character } from '../../types';
import { m } from '../build';

export const dumbledore: Character = {
  id: 'dumbledore', face: 'Albus Dumbledore', mask: 'The grandmaster', universe: 'hp',
  question: 'Is it right to raise a child for slaughter if it saves the world?',
  wound: 'His sister died in a fight he started with his brother and Grindelwald.',
  moments: [
    m('Grindelwald', 'Backstory', 'mask', [50, 30, 10, 70, 3], [-1, -1, -1],
      'A brilliant young friend shares his dream of wizards ruling for the greater good.',
      'Albus plans it with him until a three-way duel kills his sister.',
      'Are good intentions a defense for dangerous ideas?'),
    m('The Dursleys', 'Book 1', 'face', [30, 85, 50, 30, 3], [1, -1, -1],
      'Baby Harry needs a protection that only his mother\'s blood, in her sister, can give.',
      'He leaves Harry with relatives who will never love him.',
      'Is safety enough for a child?'),
    m('The plan', 'Books 1–7', 'mask', [70, 95, 70, 60, 5], [2, -2, -1],
      'Voldemort can only die if the piece of him inside Harry dies too.',
      'He raises Harry to walk willingly to his own death.',
      'Is a sacrifice noble if the victim was groomed for it?'),
    m('The silence', 'Book 5', 'face', [10, 60, 60, 80, 4], [-1, -1, -2],
      'Harry is linked to Voldemort\'s mind and in danger, and Dumbledore knows why.',
      'He avoids Harry all year and explains nothing until Sirius is dead.',
      'Can protecting someone from the truth be a betrayal?'),
    m('The ring', 'Before Book 6', 'mask', [10, 10, 60, 90, 4], [-1, -2, -1],
      'Marvolo Gaunt\'s ring holds the Resurrection Stone, and his dead family feels within reach.',
      'He puts it on, and the curse that will kill him begins.',
      'Does grief make even the wisest reach for a miracle?'),
    m('His own death', 'Book 6', 'mask', [40, 95, 80, 100, 4], [2, 0, 2],
      'He is dying of a curse, and Draco has been ordered to kill him.',
      'He arranges for Snape to do it instead, sparing Draco\'s soul.',
      'Can you plan your own death as a gift?'),
  ],
};
