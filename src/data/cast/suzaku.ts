import type { Character } from '../../types';
import { m } from '../build';

export const suzaku: Character = {
  id: 'suzaku', face: 'Suzaku Kururugi', mask: 'Knight of Zero', universe: 'cg',
  question: 'Is it better to change a broken system from within, or tear it down?',
  wound: 'As a child, he killed his own father to stop a war, and never forgave himself.',
  moments: [
    m('His father', 'Backstory', 'mask', [80, 75, 80, 90, 4], [1, -2, -1],
      'His father, Japan\'s prime minister, vows to fight Britannia to the last man.',
      'Ten-year-old Suzaku kills him, and Japan surrenders.',
      'Can a child\'s crime for peace ever be forgiven?'),
    m('Honorary Britannian', 'Season 1', 'face', [30, 80, 50, 50, 3], [0, 2, 1],
      'Japan is conquered. He joins the occupying army, hoping to change it by its own rules.',
      'He tells Zero to his face that results won the wrong way are worthless.',
      'Is following the rules noble when the rules are unjust?'),
    m('Euphie\'s knight', 'Season 1', 'face', [15, 90, 10, 10, 3], [1, 2, 2],
      'The kindest princess in the empire picks him, a Japanese soldier, as her knight.',
      'He serves her dream of peace with everything he has.',
      'Is loyalty to a good person enough?'),
    m('The trade', 'Season 1 finale', 'mask', [65, 40, 40, 70, 4], [0, 0, -2],
      'After Euphie\'s death he hunts Zero down and finds his best friend under the mask.',
      'He hands Lelouch to the emperor and is rewarded with a seat among the Knights of the Round.',
      'Is betraying a friend justice when the friend is a murderer?'),
    m('F.L.E.I.J.A.', 'Season 2, Ep. 18', 'mask', [100, 30, 95, 95, 5], [-2, -2, -1],
      'About to lose a duel with Kallen, the old Geass command to live takes over his will.',
      'He fires a weapon that erases the heart of the Tokyo Settlement.',
      'If your will was overridden, whose crime is it?'),
    m('The new Zero', 'Season 2, Ep. 25', 'mask', [70, 100, 50, 100, 5], [2, -1, 1],
      'Lelouch asks him to carry out the Zero Requiem.',
      'He kills his best friend before the world and gives up his own name forever.',
      'Is erasing yourself a punishment or a redemption?'),
  ],
};
