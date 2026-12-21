import type { Character } from '../../types';
import { m } from '../build';

export const eddie: Character = {
  id: 'eddie', face: 'Eddie Brock', mask: 'Venom', universe: 'spider',
  question: 'Is resentment ever righteous?',
  wound: 'He lost his job and his health in the chaos around Spider-Man, and nobody told him the truth.',
  moments: [
    m('Big brother', 'Season 1', 'face', [5, 80, 0, 0, 3], [1, 1, 2],
      'Their parents were close friends, and Eddie grew up looking out for young Peter.',
      'He treats Peter like family.',
      'What happens to loyalty that goes unreturned?'),
    m('The Lizard', 'Season 1', 'face', [20, 85, 60, 20, 3], [1, 1, 2],
      'The Lizard has Spider-Man cornered, and Spider-Man tells him to stay back.',
      'Eddie stays and pulls him out anyway.',
      'Does loyalty still count if it goes unthanked?'),
    m('The blame', 'Season 1', 'face', [40, 20, 60, 70, 3], [-1, -1, -1],
      'Hurt in the chaos around Spider-Man, he watches his job and his life slip away.',
      'He blames Spider-Man, and then Peter.',
      'Is anger at a liar justified?'),
    m('The symbiote', 'Season 1, Ep. 12', 'mask', [80, 10, 60, 60, 5], [-2, -2, -2],
      'The alien suit Peter rejected finds Eddie, full of rage.',
      'He bonds with it and becomes Venom.',
      'Is he the host or the weapon?'),
    m('The hunt', 'Seasons 1–2', 'mask', [90, 5, 40, 50, 5], [-2, -2, -2],
      'Through the symbiote, he knows who Spider-Man is.',
      'He goes after Peter and everyone Peter loves.',
      'Is revenge ever about justice?'),
    m('The cleanser', 'Season 2', 'mask', [70, 5, 60, 50, 4], [-2, -2, -2],
      'Powerless, he steals a vial of gene cleanser meant to kill the symbiote.',
      'He returns as Venom to unmask Spider-Man and force the cleanser down his throat.',
      'What does hate leave once the hate is gone?'),
  ],
};
