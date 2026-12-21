import type { Character } from '../../types';
import { m } from '../build';

export const fisk: Character = {
  id: 'fisk', face: 'Wilson Fisk', mask: 'Kingpin', universe: 'dd',
  question: 'Can you love a city and destroy it at the same time?',
  wound: 'As a boy he killed his abusive father to protect his mother.',
  moments: [
    m('His father', 'Season 1, Ep. 8', 'face', [90, 80, 100, 90, 5], [1, -2, 0],
      'His father is beating his mother.',
      'Young Wilson kills him with a hammer.',
      'Can a child who kills to protect be guilty?', 'Daredevil (Netflix)'),
    m('Vanessa', 'Season 1, Ep. 3', 'face', [0, 60, 0, 0, 3], [1, 1, 2],
      'He meets Vanessa at her art gallery, drawn to a painting called Rabbit in a Snowstorm.',
      'With her, he is gentle and shy.',
      'Does tenderness for one person redeem anything?', 'Daredevil (Netflix)'),
    m('The car door', 'Season 1, Ep. 4', 'mask', [100, 10, 40, 30, 4], [-2, -2, -2],
      'Anatoly, one of his Russian partners, interrupts his dinner date with Vanessa.',
      'Fisk beats him to death with a car door.',
      'Is rage that big ever not a choice?', 'Daredevil (Netflix)'),
    m('The new Hell\'s Kitchen', 'Season 1', 'mask', [85, 50, 20, 30, 5], [-1, -2, -1],
      'He believes the neighborhood must be torn down to be saved.',
      'He has tenants driven out and rivals killed to clear the way.',
      'Is renewal by murder still renewal?', 'Daredevil (Netflix)'),
    m('The deal', 'Season 3', 'mask', [25, 35, 60, 40, 4], [-1, -1, -1],
      'Locked in prison, he faces losing Vanessa to a life in exile.',
      'He gives the FBI intel on the Albanian Syndicate to buy a way out.',
      'Can a king buy his freedom with his own kind?', 'Daredevil (Netflix)'),
    m('The task force', 'Season 1', 'face', [65, 30, 35, 35, 4], [-1, -1, -2],
      'Now mayor of New York, he fears vigilantes will undo his plans again.',
      'He founds an Anti-Vigilante Task Force to hunt them down.',
      'Is a city safer with its kingpin in office?', 'Daredevil: Born Again'),
  ],
};
