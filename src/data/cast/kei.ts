import type { Character } from '../../types';
import { m } from '../build';

export const kei: Character = {
  id: 'kei', face: 'Kei Karuizawa', mask: 'The parasite', universe: 'cote',
  question: 'If you were broken once, is clinging to anyone strong enough still a choice?',
  wound: 'Years of brutal bullying taught her that being loud, liked and protected is the only way to survive.',
  moments: [
    m('Borrowed boyfriend', 'Season 1', 'face', [15, 5, 55, 25, 3], [0, -1, -1],
      'Kei rules Class D\'s girls as the confident girlfriend of Yosuke Hirata, the class\'s kindest and most popular boy.',
      'She keeps the couple act going, using his goodwill to guard her status. The relationship is not real.',
      'Is using someone\'s kindness fair if you are afraid?'),
    m('Denying the shove', 'Season 2', 'face', [20, 0, 65, 40, 3], [-1, -1, -1],
      'On the cruise ship, Class C\'s Manabe says Kei shoved her friend Rika in a cafe line and demands an apology.',
      'Kei denies it flatly, refuses to apologize and tries to slip away.',
      'Is refusing to apologize pride, or panic?'),
    m('Revenge request', 'Season 2', 'face', [55, 0, 70, 40, 3], [-1, -1, -1],
      'Manabe\'s group scares Kei badly. She asks Hirata to take revenge on them. He says he never agreed to fight her wars.',
      'She calls him a liar, hurls her drink and ends the relationship.',
      'Can you demand protection from someone you only used?'),
    m('Whatever you want', 'Season 2', 'mask', [35, 0, 95, 95, 5], [0, 0, -1],
      'After Manabe\'s group beats her, Ayanokoji pins her against a wall and threatens to expose her past.',
      'Kei says it is not the first time someone has forced her, and agrees to anything to keep her secret.',
      'Is surviving by surrender weakness, or the toughest thing she does?'),
    m('Hiding the VIP', 'Season 2', 'mask', [30, 25, 50, 30, 3], [0, 0, -1],
      'Kei is her group\'s hidden VIP. If the others work out it is her, the whole group loses.',
      'She secretly swaps phones with Ayanokoji so the mail she shows clears her.',
      'Is lying to your own group fair when you are the target?'),
    m('The rooftop', 'Season 2, Ep. 12', 'mask', [10, 95, 95, 90, 5], [1, 1, 2],
      'Ryuen\'s crew pins Kei on the roof and threatens to expose her past unless she names Class D\'s hidden leader.',
      'She refuses to say a word, even as they drench her with buckets of water.',
      'Is silence loyalty if you can no longer run?'),
  ],
};
