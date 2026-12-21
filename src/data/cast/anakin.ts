import type { Character } from '../../types';
import { m } from '../build';

const TPM = 'The Phantom Menace (1999)';
const AOTC = 'Attack of the Clones (2002)';
const CW = 'Star Wars: The Clone Wars';
const ROTS = 'Revenge of the Sith (2005)';
const REB = 'Star Wars Rebels';
const KEN = 'Obi-Wan Kenobi (2022)';
const ROTJ = 'Return of the Jedi (1983)';

export const anakin: Character = {
  id: 'anakin', face: 'Anakin Skywalker', mask: 'Darth Vader', universe: 'sw',
  intro: 'Anakin is a gifted Jedi who grew up enslaved and fears losing the people he loves. When his mother dies, he takes revenge on an entire village.',
  question: 'Is love that refuses loss a virtue or a sickness?',
  wound: 'Born a slave, he left his mother behind and never stopped fearing he would lose someone again.',
  extended: true,
  versions: [TPM, AOTC, CW, ROTS, REB, KEN, ROTJ],
  moments: [
    m('Leaving his mother', 'Episode I', 'face', [10, 60, 70, 70, 2], [1, 1, 1],
      'Freed from slavery, he can train as a Jedi, but his mother must stay behind on Tatooine.',
      'He says goodbye and leaves with Qui-Gon for the future he was promised.',
      'Should a child have to choose between his mother and his future?', TPM),
    m('The Tusken camp', 'Episode II', 'mask', [100, 20, 75, 60, 5], [-2, -2, -2],
      'He finds his mother dying in a Tusken camp after a month of captivity and torture.',
      'He slaughters the whole camp, the women and children too.',
      'Does grief explain an atrocity, or only describe it?', AOTC),
    m('The vision on Mortis', 'Season 3, Ep. 17', 'mask', [40, 70, 80, 40, 3], [-1, -1, -1],
      'On the strange world of Mortis, the Son shows him his future: the Jedi dying, Mustafar, a planet destroyed.',
      'To stop it from happening, he joins the Son and turns on Obi-Wan, until the Father erases the memory.',
      'Would you embrace darkness to stop the darkness you foresee?', CW),
    m('Letting Ahsoka go', 'Season 5, Ep. 20', 'face', [20, 95, 60, 70, 3], [1, 2, 2],
      'The Council expels his Padawan, Ahsoka, for a bombing she did not commit.',
      'He hunts down the real bomber, clears her name, and lets her walk away from the Order.',
      'Is letting someone leave the truest proof that you love them?', CW),
    m('Dooku', 'Episode III', 'mask', [75, 45, 55, 40, 3], [1, -2, -1],
      'Count Dooku is disarmed and at his mercy. Palpatine tells him to kill him.',
      'He beheads the unarmed prisoner, then admits it was not the Jedi way.',
      'Is it murder if he deserved it and you were ordered to?', ROTS),
    m('The Temple', 'Episode III', 'mask', [100, 25, 80, 95, 5], [-2, -2, -2],
      'Sidious promises him the power to save Padmé from the death he keeps foreseeing.',
      'He helps kill Mace Windu, kneels to the Sith and leads the attack on the Jedi Temple.',
      'Can you commit the worst crime imaginable out of love?', ROTS),
    m('Mustafar', 'Episode III', 'mask', [95, 10, 60, 100, 5], [-2, -2, -2],
      'Padmé flies to Mustafar to beg him to leave with her. Obi-Wan has stowed away on her ship.',
      'Believing she betrayed him, he chokes the woman he fell to save.',
      'When love becomes possession, is it still love?', ROTS),
    m('Malachor', 'Season 2 finale', 'mask', [85, 5, 30, 60, 4], [-2, -2, -2],
      'In a Sith temple on Malachor, his old Padawan Ahsoka cracks his helmet open. For a moment, Anakin\'s voice says her name.',
      'When she swears she will not leave him again, he answers that she will die, and fights on.',
      'Is there anyone left inside the mask to save?', REB),
    m('Not your failure', 'Part VI', 'mask', [70, 0, 40, 50, 4], [-1, -2, -2],
      'He hunts Obi-Wan across the galaxy, cutting down anyone in his way. Obi-Wan beats him, breaks his helmet and says he is sorry.',
      'He refuses the apology: Obi-Wan did not kill Anakin Skywalker. He did.',
      'Can you forgive someone who insists there is nobody to forgive?', KEN),
    m('His son', 'Episode VI', 'face', [60, 100, 70, 100, 5], [2, 1, 2],
      'The Emperor is killing Luke with lightning in front of him.',
      'He throws his master down the reactor shaft and dies as Anakin.',
      'Can one act redeem a lifetime of atrocities?', ROTJ),
  ],
};
