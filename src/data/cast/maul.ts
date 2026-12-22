import type { Character } from '../../types';
import { m } from '../build';

const TPM = 'The Phantom Menace (1999)';
const CW = 'Star Wars: The Clone Wars';
const SL = 'Star Wars: Maul - Shadow Lord';
const SOLO = 'Solo: A Star Wars Story (2018)';
const REB = 'Star Wars Rebels';

export const maul: Character = {
  id: 'maul', face: 'Darth Maul', mask: 'Lord Maul', universe: 'sw',
  intro: 'Raised as an assassin and discarded by his master, Maul clings to revenge. He slaughters an entire village just to draw out Obi-Wan, the Jedi who defeated him.',
  question: 'Can someone forged into a weapon ever become anything else?',
  wound: 'Taken from his mother as a child and made into Sidious\'s weapon, he was cut in half, thrown away and replaced.',
  extended: true,
  versions: [TPM, CW, SL, SOLO, REB],
  moments: [
    m('Duel of the Fates', 'Episode I', 'face', [95, 5, 15, 90, 5], [-2, -2, -2],
      'Sidious sends his hidden apprentice to Naboo. Qui-Gon Jinn and Obi-Wan Kenobi stand between him and the Queen.',
      'He runs Qui-Gon through, then gloats over Obi-Wan instead of finishing him, and is cut in half.',
      'Is a weapon guilty, or only the hand that forged it?', TPM),
    m('The bait', 'Season 4, Ep. 22', 'face', [95, 0, 20, 10, 4], [-2, -2, -2],
      'His brother Savage finds him mad and half-dead on a junk world. Mother Talzin restores his mind and gives him new legs.',
      'His first act as a free man is to slaughter villagers on Raydonia, just to draw Obi-Wan out.',
      'Does years of suffering excuse what you do once you are free?', CW),
    m('Taking Mandalore', 'Season 5, Ep. 15', 'mask', [80, 10, 40, 10, 4], [-1, -2, -2],
      'He builds an army of crime lords and lets Death Watch "save" Mandalore from it. Then Pre Vizsla throws him in a cell.',
      'He breaks out, kills Vizsla in single combat, takes the Darksaber and rules through a puppet prime minister.',
      'Is a throne won by a staged crisis any less yours?', CW),
    m('Satine', 'Season 5, Ep. 16', 'face', [100, 0, 10, 5, 5], [-2, -2, -2],
      'Obi-Wan comes alone to rescue Duchess Satine. Held captive, he tells Maul the Nightsisters chose the dark side for him.',
      'He runs Satine through with the Darksaber so that Obi-Wan will share his pain.',
      'Can revenge ever be paid in someone else\'s blood?', CW),
    m('Cast aside', 'Season 5, Ep. 16', 'mask', [70, 20, 95, 100, 4], [0, 0, 0],
      'Sidious comes to Mandalore, tells him he has been replaced, and kills his brother Savage in front of him.',
      'He takes up both blades against the master who made him, loses, and begs for mercy.',
      'What do you owe the person who made you a monster?', CW),
    m('The warning', 'Season 7, Ep. 10', 'mask', [45, 45, 70, 40, 4], [1, 0, 0],
      'In the war\'s last days he has foreseen Sidious taking Anakin as his new apprentice. Ahsoka comes to Mandalore instead of Obi-Wan.',
      'He tells her the truth about Sidious and asks her to join him. When she refuses, he fights her.',
      'Should you trust the truth when a monster tells it?', CW),
    m('The offered blade', 'Chapter 10', 'face', [45, 40, 75, 20, 4], [0, -1, -1],
      'Maul and Jedi Master Daki fight Darth Vader. When Daki\'s Padawan, Devon Izara, is in danger, Maul shoves Daki at Vader, who kills him.',
      'He gives her half of his lightsaber, gets her out alive, and promises to train her for revenge.',
      'Is it a rescue if you are remaking her in your image?', SL),
    m('Crimson Dawn', 'Final scene', 'mask', [40, 5, 10, 0, 2], [-1, -1, -2],
      'He rules the Crimson Dawn syndicate from the shadows. Qi\'ra reports that its figurehead, Dryden Vos, is dead and the coaxium stolen.',
      'He calls her to Dathomir and raises her to Vos\'s place at his side.',
      'Is power still power if no one can see who holds it?', SOLO),
    m('The old master', 'Season 2 finale', 'mask', [85, 5, 30, 30, 4], [-2, -2, -2],
      'Stranded on Malachor for years, he poses as a harmless old man and helps Ezra, Kanan and Ahsoka fight the Inquisitors.',
      'At the top of the Sith temple he turns on them, blinds Kanan, and reveals he means to make Ezra his apprentice.',
      'Is help ever a gift when it comes with a hook?', REB),
    m('Twin Suns', 'Season 3, Ep. 20', 'mask', [60, 30, 60, 100, 5], [-1, -1, 0],
      'Using Ezra as bait, he finally finds Obi-Wan in the Tatooine desert, an old hermit guarding someone.',
      'He draws his saber one last time, falls in a single exchange, and dies asking if the boy is the Chosen One.',
      'Is there peace in hearing that someone else will finish your revenge?', REB),
  ],
};
