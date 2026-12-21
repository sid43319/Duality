import type { Character } from '../../types';
import { m } from '../build';

export const azula: Character = {
  id: 'azula', face: 'Princess Azula', mask: 'Fire Lord Azula', universe: 'atla',
  intro: 'Azula is a brilliant Fire Nation princess who trusts fear more than affection. She turns a city’s secret police against its rulers and locks up even her closest friends for defying her.',
  question: 'Is fear a better foundation than love?',
  wound: 'Raised as her father\'s weapon, she believed her own mother thought she was a monster.',
  moments: [
    m('Ba Sing Se', 'Book 2', 'face', [85, 10, 10, 10, 5], [-1, -2, -2],
      'An unconquerable city is held together by its secret police, the Dai Li.',
      'With two friends and a few lies, she wins over the Dai Li and takes the city from inside.',
      'Is genius admirable when it serves cruelty?'),
    m('The crypt', 'Book 2, Ep. 20', 'face', [95, 15, 20, 10, 4], [-2, -2, -2],
      'Aang has finally entered the Avatar State.',
      'She strikes him with lightning as he rises, nearly killing him.',
      'Is winning the only thing that matters?'),
    m('Mai and Ty Lee', 'Book 3, Ep. 15', 'mask', [70, 10, 60, 80, 4], [-1, -1, -2],
      'At the Boiling Rock, her two friends turn on her to help Zuko escape.',
      'She has them both locked up, and something in her starts to crack.',
      'Can you command loyalty you never earned?'),
    m('The coronation', 'Series finale', 'mask', [50, 0, 85, 95, 4], [0, 0, -1],
      'Left to rule alone before her coronation, she banishes her servants one by one.',
      'She sees her mother in the mirror and shatters it.',
      'Is her breakdown a villain\'s punishment or a child\'s tragedy?'),
    m('The final Agni Kai', 'Series finale', 'face', [95, 5, 80, 90, 4], [-2, -2, -2],
      'She is losing her Agni Kai with Zuko, and he will not back down.',
      'She aims lightning at Katara to break him.',
      'Is someone with no other way left still choosing?'),
  ],
};
