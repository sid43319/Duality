import type { Character } from '../../types';
import { m } from '../build';

export const ichinose: Character = {
  id: 'ichinose', face: 'Honami Ichinose', mask: 'The shoplifter', universe: 'cote',
  question: 'Can you lead others if you hide your worst mistake?',
  wound: 'A secret from her middle school years, when she shoplifted and nearly quit school, still shadows her.',
  moments: [
    m('Facing down Ryuen', 'Season 1', 'face', [5, 95, 30, 15, 2], [1, 1, 2],
      'Ryuen\'s Class C boys are about to fight Ken Sudo, a Class D student she barely knows.',
      'Honami steps in, sees through their lie and threatens to call security until they leave.',
      'Should you protect strangers from another class?'),
    m('Outcome one', 'Season 2', 'face', [0, 80, 25, 15, 2], [1, 1, 2],
      'On the ship, a hidden VIP exam turns every group into suspects. Honami\'s group stays quiet.',
      'She takes the lead and asks everyone to assume no one is the VIP, so all can pass together.',
      'Is trusting everyone wise when the exam rewards betrayal?'),
    m('Helping Class C anyway', 'Season 2', 'face', [5, 90, 20, 30, 2], [1, 1, 2],
      'At the Sports Festival, Ryuen\'s class refuses to cooperate with her own team.',
      'She guards and supports them anyway, until their plan succeeds.',
      'Do you help an ally who will not help you?'),
    m('Smiling through rumors', 'Light novel, Year 1 Vol. 9', 'mask', [20, 25, 80, 80, 4], [-1, -1, -1],
      'Class A\'s Sakayanagi spreads ugly rumors about her past. One of them, shoplifting, is true.',
      'Honami says nothing, keeps smiling and refuses to confirm or deny any of it.',
      'Is silence a lie when the rumor is true?'),
    m('Shut away', 'Light novel, Year 1 Vol. 9', 'mask', [0, 10, 90, 90, 4], [0, 1, 1],
      'The rumors push her to lock herself in her room and skip class. Ayanokoji comes to see her.',
      'She admits to him she was a shoplifter, a secret only one other senior knew.',
      'Is it easier to confess to someone outside your circle?'),
    m('The public confession', 'Light novel, Year 1 Vol. 9', 'mask', [5, 75, 95, 90, 5], [1, 2, 2],
      'Sakayanagi demands she confess in front of Class B, give back their points and step down.',
      'She tells her classmates she was once a shoplifter, yet refuses to resign as their leader.',
      'Can a leader who broke the rules still lead?'),
  ],
};
