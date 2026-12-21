import type { Character } from '../../types';
import { m } from '../build';

export const hermione: Character = {
  id: 'hermione', face: 'Hermione Granger', mask: 'The rule-breaker', universe: 'hp',
  question: 'When the rules fail the people they protect, who gets to break them?',
  wound: 'She has to be right about everything, because she fears being ordinary without it.',
  moments: [
    m('Hats for the elves', 'Goblet of Fire', 'face', [10, 90, 10, 15, 2], [0, 1, 1],
      'Hermione starts a campaign for house-elf rights. The elves at Hogwarts have no interest and want no pay.',
      'She hides knitted hats around Gryffindor Tower to free them anyway, and the elves refuse to clean up.',
      'Is freeing someone who did not ask still kindness?', 'Goblet of Fire (book)'),
    m('Rita in a jar', 'Goblet of Fire', 'mask', [30, 45, 20, 5, 3], [0, -1, -1],
      'Rita Skeeter keeps printing lies about Harry and Hermione. Hermione works out she is an unregistered Animagus beetle.',
      'Hermione traps her in a jar and threatens to expose her unless she stops writing for a year.',
      'Is blackmail fair when the target is a liar?', 'Goblet of Fire (film)'),
    m('The jinxed list', 'Order of the Phoenix', 'mask', [35, 40, 40, 10, 3], [0, -1, -1],
      'The secret student group Dumbledore\'s Army signs a parchment, promising to keep it quiet. Hermione secretly puts a curse on it.',
      'Marietta Edgecombe betrays the group, and the word SNEAK breaks out across her face.',
      'Is a trap fair if everyone signed on knowing the risk?', 'Order of the Phoenix (book)'),
    m('Lost in the forest', 'Order of the Phoenix', 'mask', [55, 65, 70, 30, 4], [0, -1, 0],
      'Umbridge is about to torture Harry for the truth. Hermione says Dumbledore\'s secret weapon is hidden in the Forbidden Forest.',
      'She leads Umbridge deep into the forest, where the centaurs carry her off.',
      'Is lying someone to danger fair when they would do worse?', 'Order of the Phoenix (book)'),
    m('Wiping her parents', 'Deathly Hallows', 'face', [45, 95, 85, 95, 5], [1, -1, 1],
      'Voldemort is gaining power and her parents are targets. She cannot tell them why they must leave.',
      'She erases their memories of her and sends them to Australia under new names.',
      'Can you protect someone by removing their say?', 'Deathly Hallows Part 1 (film)'),
    m('Malfoy Manor', 'Deathly Hallows', 'face', [5, 100, 100, 100, 4], [1, 1, 2],
      'Bellatrix carves a word into her arm with a knife and demands to know how Hermione got the sword of Gryffindor.',
      'Hermione keeps telling the same lie while Bellatrix tortures her, and gives her friends no more than she must.',
      'What is loyalty if it can be broken?', 'Deathly Hallows Part 1 (film)'),
  ],
};
