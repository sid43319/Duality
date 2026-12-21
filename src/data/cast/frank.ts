import type { Character } from '../../types';
import { m } from '../build';

export const frank: Character = {
  id: 'frank', face: 'Frank Castle', mask: 'The Punisher', universe: 'dd',
  question: 'If the system fails, are you allowed to replace it?',
  wound: 'He watched his wife and children die in a gang shootout in a park.',
  moments: [
    m('The park', 'Season 2', 'face', [0, 50, 100, 100, 5], [0, 0, 0],
      'He takes his wife and children for a picnic in Central Park.',
      'Caught in a gang shootout, he watches his family die and survives a bullet to the head.',
      'What does grief owe the world?', 'Daredevil (Netflix)'),
    m('The war', 'Season 2', 'mask', [100, 75, 50, 70, 5], [1, -2, -1],
      'The Irish mob, the bikers and the cartel he blames still walk free.',
      'He wipes out their crews, one by one.',
      'Is a war on criminals still a war crime?', 'Daredevil (Netflix)'),
    m('The rooftop', 'Season 2, Ep. 3', 'mask', [60, 80, 60, 50, 4], [1, -1, 0],
      'He chains Daredevil to a chimney and forces him to listen.',
      'He tells Matt he is one bad day away from becoming him.',
      'Who is right on the rooftop?', 'Daredevil (Netflix)'),
    m('Pete Castiglione', 'Season 1, Ep. 1', 'face', [0, 10, 30, 50, 3], [0, 0, 1],
      'He believes his family is avenged and the Punisher is finished.',
      'He lives quietly as a construction worker named Pete Castiglione.',
      'Can a man retire from vengeance?', 'The Punisher (Netflix)'),
    m('The trap', 'Season 1', 'mask', [90, 70, 80, 60, 4], [1, -1, -1],
      'He learns Russo and Rawlins were part of the plot behind his family\'s deaths.',
      'He lets them capture him, then kills Rawlins when Russo frees him.',
      'Is it still justice if you plan to be caught?', 'The Punisher (Netflix)'),
    m('The carousel', 'Season 1 finale', 'mask', [100, 40, 80, 90, 5], [-1, -1, -1],
      'Billy Russo, his closest friend, helped bury the truth about Central Park.',
      'He ruins Billy\'s face in a brutal fight and does not finish him.',
      'Is mercy the same as weakness?', 'The Punisher (Netflix)'),
  ],
};
