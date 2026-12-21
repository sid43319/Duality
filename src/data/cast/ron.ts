import type { Character } from '../../types';
import { m } from '../build';

export const ron: Character = {
  id: 'ron', face: 'Ron Weasley', mask: 'The jealous friend', universe: 'hp',
  question: 'Can you be a good friend while resenting the person you are standing beside?',
  wound: 'He has always been somebody\'s younger brother or somebody\'s best friend, and never the first choice.',
  moments: [
    m('The chess game', 'Sorcerer\'s Stone', 'face', [0, 95, 50, 75, 4], [1, 1, 2],
      'A life-size chess board blocks the way to the Philosopher\'s Stone, and the only way across is to play. Ron takes charge.',
      'He steers Harry and Hermione across and gives up his own square so they can win.',
      'Is courage in the second row any smaller?', 'Sorcerer\'s Stone (film)'),
    m('One-legged stand', 'Prisoner of Azkaban', 'face', [0, 100, 90, 50, 3], [1, 1, 2],
      'Sirius Black drags Ron down into the Shrieking Shack. Ron\'s leg is broken, and Sirius is coming for Harry.',
      'Ron stands on one leg between them and says he will have to kill all of them.',
      'Does fear make bravery bigger or smaller?', 'Prisoner of Azkaban (film)'),
    m('The cold shoulder', 'Goblet of Fire', 'mask', [5, 0, 15, 30, 3], [-1, -1, -2],
      'Harry\'s name comes out of the Goblet and everyone cheers. Ron assumes he put it in and left him out.',
      'He stops speaking to Harry for weeks, even as Harry faces a deadly tournament.',
      'Is envy easier to forgive when you apologize?', 'Goblet of Fire (book)'),
    m('Flaunting Lavender', 'Half-Blood Prince', 'mask', [10, 0, 10, 10, 3], [-1, -1, -2],
      'Hermione is plainly hurt that he has not asked her to Slughorn\'s party. Ron has just started seeing Lavender Brown.',
      'He kisses Lavender in full view of Hermione for weeks, and blames her for being upset.',
      'How cruel is it to be casually unkind?', 'Half-Blood Prince (film)'),
    m('Leaving the tent', 'Deathly Hallows', 'mask', [5, 0, 70, 60, 4], [-1, -1, -2],
      'Months into the Horcrux hunt with no results, Ron is hungry, scared and worn down by the locket he wears.',
      'He tells Harry and Hermione they are wasting their time, and walks out into the dark.',
      'Does the locket excuse it, or just explain it?', 'Deathly Hallows (book)'),
    m('Destroying the locket', 'Deathly Hallows', 'face', [25, 95, 85, 60, 5], [2, 1, 2],
      'Ron finds his way back, pulls Harry from a frozen pool, and then must face the locket with the sword.',
      'He opens it against its whispers of his fears and drives the sword through it.',
      'Is facing fear again braver than never fleeing?', 'Deathly Hallows (book)'),
  ],
};
