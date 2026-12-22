import type { Character } from '../../types';
import { m } from '../build';

const F = 'Star Wars films';
const CW = 'Star Wars: The Clone Wars';

export const yoda: Character = {
  id: 'yoda', face: 'Yoda', mask: 'The general', universe: 'sw',
  intro: 'Yoda is a centuries-old Jedi teacher who warns his students against acting out of fear. When the Republic comes under threat, he leads an army into battle to defend it.',
  question: 'Can a keeper of peace lead an army and stay a Jedi?',
  wound: 'He is nine hundred years old and carries the order he built, unable to see that his own certainty is the thing blinding it.',
  versions: [F, CW],
  moments: [
    m('Fear is the path', 'Episode I', 'face', [5, 70, 40, 20, 3], [0, 1, 1],
      'The Council examines Anakin. Yoda senses a boy whose future is clouded, afraid of losing his mother.',
      'He warns Anakin that fear leads to the dark side, and the Council refuses him anyway.',
      'Can you warn a child away from the thing he fears?', F),
    m('Armies of the Republic', 'Episode II', 'mask', [75, 60, 65, 50, 4], [1, -1, -1],
      'Jedi are about to die in the Geonosis arena. A clone army arrives, ordered in secret years ago by one Jedi Master.',
      'Yoda leads the clone troopers into battle, and the Jedi become generals in a war.',
      'Should peacekeepers command an army they never asked for?', F),
    m('Destiny', 'Season 6, Ep. 12', 'mask', [20, 65, 55, 60, 3], [1, 1, 2],
      'Yoda enters a trial of fear on a strange planet and faces a dark shadow of himself.',
      'He admits the shadow is part of him, then refuses it any power over him.',
      'Is the dark side something you destroy or something you accept?', CW),
    m('Order 66', 'Episode III', 'mask', [95, 60, 95, 90, 5], [0, -1, 0],
      'On Kashyyyk, Yoda feels his Jedi dying across the galaxy. His own clone troopers turn their guns on him.',
      'He cuts down the clones who attack him and escapes the planet.',
      'Is it self-defense to kill soldiers who had no say?', F),
    m('Retreat from Sidious', 'Episode III', 'face', [60, 70, 90, 70, 4], [-1, 0, 0],
      'Yoda duels Darth Sidious in the Senate chamber, and neither can win.',
      'He retreats with Bail Organa and goes into exile rather than fight to the death.',
      'Is surviving to fight another day wisdom or surrender?', F),
    m('The reluctant teacher', 'Episode V', 'face', [5, 85, 45, 30, 4], [-1, 1, 1],
      'On Dagobah he trains Luke, who is impatient. Luke senses his friends are in danger.',
      'He warns Luke to stay and finish his training, but lets him leave.',
      'Does a master fail by letting a student walk away?', F),
  ],
};
