import type { Character } from '../../types';
import { m } from '../build';

export const snape: Character = {
  id: 'snape', face: 'Severus Snape', mask: 'The double agent', universe: 'hp',
  intro: 'Snape is a bitter teacher who takes old grudges out on his students. Guilt over the death of his childhood friend Lily drives him to risk his life protecting her son.',
  question: 'Does bravery for one person excuse cruelty to everyone else?',
  wound: 'He lost Lily, the only person who was ever kind to him, to his own choices.',
  moments: [
    m('The Death Eater', 'Backstory', 'face', [80, 10, 30, 30, 4], [-2, -2, -2],
      'Bitter and brilliant, he finds belonging among blood purists.',
      'He takes the Dark Mark.',
      'Does choosing the wrong side out of loneliness count less?'),
    m('Lily', 'Backstory', 'mask', [20, 60, 90, 90, 5], [1, 1, 1],
      'He learns the prophecy he passed to Voldemort will get Lily killed.',
      'He begs Dumbledore to protect her and becomes a spy.',
      'Is changing sides for one person a real change?'),
    m('The classroom', 'Books 1–6', 'face', [50, 5, 10, 10, 3], [-1, -1, -2],
      'His students have done nothing to him.',
      'He bullies Neville and Harry for years.',
      'Does a hidden good outweigh visible cruelty?'),
    m('The tower', 'Book 6', 'mask', [90, 90, 80, 95, 5], [2, -1, 1],
      'Dumbledore is dying of a curse and asks Snape to kill him when the time comes.',
      'He does it in front of Draco and the Death Eaters, and is hated for it.',
      'Is a mercy killing murder if the victim planned it?'),
    m('The memories', 'Book 7', 'mask', [0, 95, 100, 100, 5], [2, 2, 2],
      'Nagini has bitten him and he is dying. Harry comes to his side.',
      'He gives Harry his memories, and with them the truth.',
      'Can one truth rewrite a whole life?'),
  ],
};
