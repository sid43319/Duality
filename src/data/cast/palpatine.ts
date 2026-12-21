import type { Character } from '../../types';
import { m } from '../build';

export const palpatine: Character = {
  id: 'palpatine', face: 'Sheev Palpatine', mask: 'Darth Sidious', universe: 'sw',
  intro: 'Palpatine is a soft-spoken senator with the patience to spend years engineering a crisis. He secretly directs both sides of a war so frightened lawmakers will hand him more power.',
  question: 'What does evil look like when it is patient?',
  wound: 'The story never gives him one. That is the point.',
  moments: [
    m('The kindly senator', 'The prequels', 'face', [30, 10, 0, 0, 2], [0, -1, -2],
      'A soft-spoken politician, he takes a lonely, gifted boy under his wing.',
      'He spends years earning Anakin\'s trust, and every kindness is an investment.',
      'Is kindness with an agenda still kindness?'),
    m('The blockade', 'The Phantom Menace', 'mask', [80, 5, 0, 0, 4], [-2, -2, -2],
      'As Sidious, he secretly arranges the Trade Federation\'s invasion of his own planet, Naboo.',
      'He rides the crisis to a vote of no confidence and becomes Supreme Chancellor.',
      'Can you trust someone to solve a crisis he created?'),
    m('Both sides', 'The Clone Wars', 'mask', [95, 5, 0, 0, 5], [-2, -2, -2],
      'He leads the Republic as Chancellor and, through Count Dooku, the Separatists as Sidious.',
      'He lets the galaxy bleed for three years while collecting emergency powers.',
      'Is war ever only a means to an end?'),
    m('Order 66', 'Revenge of the Sith', 'mask', [100, 0, 0, 0, 5], [-2, -2, -2],
      'Every clone trooper carries a hidden command, planted long before the war began.',
      'He gives the order, and the Jedi are slaughtered in a single night.',
      'What do you call a betrayal planned for a decade?'),
    m('The Empire', 'Revenge of the Sith', 'face', [85, 5, 0, 0, 4], [-2, -2, -2],
      'Scarred from his duel with Mace Windu, he stands before the Senate.',
      'He declares himself Emperor, and the chamber applauds.',
      'How does a free people vote itself into chains?'),
  ],
};
