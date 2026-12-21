import type { Character } from '../../types';
import { m } from '../build';

const F = 'Star Wars films';
const CW = 'Star Wars: The Clone Wars';

export const dooku: Character = {
  id: 'dooku', face: 'Count Dooku', mask: 'Darth Tyranus', universe: 'sw',
  intro: 'Dooku is a proud former Jedi who lost faith in a corrupt government. To keep his new master’s favor, he orders his fleet to fire on his own apprentice.',
  question: 'If the system you served is truly corrupt, does that justify serving a worse one?',
  wound: 'A Jedi Master who saw the Republic\'s rot and chose a Sith master to tear it down, only to become his tool.',
  versions: [F, CW],
  moments: [
    m('The offer', 'Episode II', 'face', [10, 65, 30, 60, 4], [-1, -1, -1],
      'Captured on Geonosis, Obi-Wan faces Dooku. The Count says the Senate is controlled by a Sith Lord, Darth Sidious.',
      'He asks Obi-Wan to join him and destroy the Sith, while hiding that he serves one.',
      'Can a half-truth be the best way to recruit?', F),
    m('Arena duel', 'Episode II', 'mask', [95, 15, 40, 20, 4], [-2, -1, -2],
      'Obi-Wan and Anakin ambush him in the Geonosis hangar, and Anakin attacks in anger.',
      'He wounds Obi-Wan, cuts off Anakin\'s arm, then escapes Yoda in the collapse.',
      'Is beating two young Jedi anything to be proud of?', F),
    m('Silence or free', 'Season 1, Ep. 9', 'mask', [70, 10, 55, 25, 3], [-1, -2, -2],
      'The Jedi hold Nute Gunray for trial. If he talks, Sidious\'s plans may be exposed.',
      'Dooku orders Asajj Ventress to either free the Viceroy or kill him.',
      'Is murdering your own ally to protect a secret justified?', CW),
    m('Abandoning Ventress', 'Season 3, Ep. 12', 'mask', [90, 5, 80, 70, 4], [-2, -2, -2],
      'Sidious orders Dooku to destroy his apprentice. Ventress calls him for help.',
      'He abandons her and orders his own fleet to bombard her ship.',
      'Is betraying a loyal student ever excusable under orders?', CW),
    m('Last duel', 'Episode III', 'mask', [75, 5, 70, 100, 5], [-1, -1, -1],
      'Dooku holds Palpatine on the Invisible Hand. Anakin and Obi-Wan arrive to rescue him.',
      'He knocks out Obi-Wan, then duels Anakin until his hands are cut off and Palpatine orders him killed.',
      'Did serving a Sith master doom him from the start?', F),
  ],
};
