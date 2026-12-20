import type { Character } from '../../types';
import { m } from '../build';

export const kallen: Character = {
  id: 'kallen', face: 'Kallen Stadtfeld', mask: 'Kallen Kozuki', universe: 'cg',
  question: 'Is loyalty to a cause still yours when you follow it through someone else\'s lies?',
  wound: 'Half Britannian and half Japanese, she lost her brother Naoto to the resistance and blamed her mother for staying with the people who conquered Japan.',
  moments: [
    m('The sickly heiress', 'Season 1, Ep. 2–3', 'face', [25, 60, 60, 40, 3], [0, -1, 0],
      'By day she is Kallen Stadtfeld, a frail noble girl at Ashford Academy. By night she pilots stolen Knightmares for a Japanese resistance cell.',
      'She plays the delicate Britannian daughter perfectly while planning attacks on the empire that pays for her life.',
      'Is living a lie betrayal when the truth would get you killed?'),
    m('Choosing Zero', 'Season 1, Ep. 8', 'mask', [60, 75, 40, 40, 4], [1, -1, 0],
      'A masked stranger saved her cell in Shinjuku and now offers to turn scattered terrorists into an army.',
      'She follows Zero into the Black Knights without knowing his face and soon becomes his ace in the Guren.',
      'Can you trust a leader who refuses to show you who he is?'),
    m('Her mother', 'Season 1, Ep. 9', 'face', [20, 70, 50, 50, 3], [1, 1, 2],
      'She despised her mother for serving as a maid in her father\'s house. Then she finds her mother wrecked by the drug Refrain.',
      'She learns her mother endured humiliation only to stay near her, and vows to stand by her.',
      'Is it weakness or love to swallow your pride for your child?'),
    m('Zero is Lelouch', 'Season 1, Ep. 25', 'mask', [10, 40, 70, 80, 4], [-1, 0, 0],
      'On Kamine Island, Suzaku shoots off Zero\'s mask. Kallen sees her classmate Lelouch underneath.',
      'Shocked that he hid his face and used Geass, she walks away from him as he faces Suzaku alone.',
      'Does a leader\'s lie cancel everything good he did through you?'),
    m('You must live', 'Season 2, Ep. 19', 'mask', [25, 30, 90, 90, 5], [-1, 0, -1],
      'The Black Knights turn on Zero after Schneizel exposes his Geass. Kallen, his Q-1, begs to know what she is to him.',
      'Lelouch only tells her she must live. She walks away and leaves him to the guns.',
      'Is walking away from a liar loyalty to truth or abandonment?'),
    m('Guren against Lancelot', 'Season 2, Ep. 24–25', 'mask', [75, 85, 60, 70, 4], [1, 1, 1],
      'Lelouch now rules as a tyrant emperor. Kallen fights for the Black Knights against his Knight of Zero above Mount Fuji.',
      'She duels Suzaku to the end and destroys the Lancelot, still not knowing Lelouch planned his own death.',
      'Can you fight someone you love because they became what you fought?'),
  ],
};
