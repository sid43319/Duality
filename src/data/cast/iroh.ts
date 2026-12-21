import type { Character } from '../../types';
import { m } from '../build';

export const iroh: Character = {
  id: 'iroh', face: 'Iroh', mask: 'Dragon of the West', universe: 'atla',
  intro: 'Iroh is a tea-loving general who lost his son while trying to conquer a city. He brings a gentler touch to raising his nephew, offering patience and forgiveness when the boy lashes out.',
  question: 'Can a man who waged war become the wisest voice for peace?',
  wound: 'His son died at the walls of a city he was trying to conquer.',
  moments: [
    m('The siege', 'Backstory', 'mask', [70, 30, 30, 40, 4], [-1, -1, -1],
      'The Fire Nation\'s greatest general lays siege to the Earth Kingdom capital, Ba Sing Se.',
      'He holds the siege for six hundred days.',
      'Can a good man be a great conqueror?'),
    m('Lu Ten', 'Backstory', 'face', [10, 60, 90, 100, 5], [1, 1, 1],
      'His only son is killed in the fighting at the walls.',
      'He abandons the siege and walks away from the war.',
      'Does grief make a man wise, or only tired?'),
    m('Dragon of the West', 'Book 2, Ep. 20', 'mask', [55, 70, 80, 50, 4], [0, 0, 1],
      'Azula springs a Dai Li ambush on him and Zuko in Ba Sing Se.',
      'He breathes fire to break free, then flees when Zuko turns to fight his sister.',
      'Does a peaceful man still carry the dragon?'),
    m('Zuko', 'Book 3, Ep. 19', 'face', [0, 100, 60, 60, 5], [2, 2, 2],
      'His nephew betrayed him in Ba Sing Se, and now comes back to beg forgiveness.',
      'He hugs Zuko before the apology is finished, saying he was never angry.',
      'Is forgiveness given before it is earned the strongest kind?'),
    m('The Grand Lotus', 'Series finale', 'face', [55, 90, 60, 40, 5], [1, 1, 1],
      'Ba Sing Se, the city he once besieged, is still held by the Fire Nation.',
      'He calls in the Order of the White Lotus and leads them to free it.',
      'Can freeing a city repay besieging it?'),
  ],
};
