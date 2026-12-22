import type { Character } from '../../types';
import { m } from '../build';

export const aang: Character = {
  id: 'aang', face: 'Aang', mask: 'The Avatar', universe: 'atla',
  intro: 'Aang is a playful young monk who can control all four elements. Even with a war to end, he looks for ways to stop his enemies without taking a life.',
  question: 'Is there always a third option between killing and losing?',
  wound: 'He woke up a hundred years late and found his entire people gone.',
  moments: [
    m('The storm', 'Book 1, Ep. 12', 'face', [0, 20, 80, 90, 4], [-1, -1, 0],
      'Told he is the Avatar and will be taken away from his mentor, Gyatso, he panics.',
      'He runs away, and the world falls to war without him.',
      'Is running from a duty you never asked for a crime?'),
    m('The ocean spirit', 'Book 1, Ep. 20', 'mask', [85, 70, 90, 60, 5], [1, -1, -1],
      'Admiral Zhao kills the Moon Spirit during the attack on the North, and the waterbenders lose their power.',
      'Aang merges with the Ocean Spirit and wrecks the Fire Nation fleet.',
      'Can the Avatar wage war once and stay the Avatar?'),
    m('Letting go', 'Book 2, Ep. 19', 'face', [0, 60, 50, 40, 3], [-1, -1, 1],
      'To master the Avatar State, he must let go of his love for Katara.',
      'He cannot do it, and keeps her.',
      'Is attachment a weakness or the whole point?'),
    m('Zuko\'s lesson', 'Book 3, The Western Air Temple', 'face', [0, 80, 40, 20, 4], [1, 1, 2],
      'Zuko, who hunted him for years, begs to join the team and teach him firebending.',
      'Aang accepts him, over his friends\' anger.',
      'Who deserves a second chance, and who decides?'),
    m('Ozai', 'Series finale', 'mask', [20, 95, 90, 50, 5], [1, 2, 2],
      'Everyone, even his past lives, tells him he must kill the Fire Lord.',
      'He takes away Ozai\'s bending instead and spares his life.',
      'Is a principle worth keeping if a miracle had to save it?'),
  ],
};
