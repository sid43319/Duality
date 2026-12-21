import type { Character } from '../../types';
import { m } from '../build';

export const lex: Character = {
  id: 'lex', face: 'Lex Luthor', mask: 'The investigator', universe: 'sv',
  question: 'Can a man raised by a monster ever be his own?',
  wound: 'His father treats him as a failed project, and the only person who ever saved him will not tell him the truth.',
  moments: [
    m('Saved by a stranger', 'Season 1, Ep. 1', 'face', [0, 70, 30, 20, 4], [1, 1, 1],
      'Lex\'s car hits Clark, then plunges off a bridge into the river. The boy he just hit pulls him out alive.',
      'He befriends Clark, who asks nothing of him.',
      'Can a friendship that starts with a debt stay honest?', 'Smallville'),
    m('Taking their place', 'Season 1, Ep. 8', 'face', [5, 95, 60, 60, 3], [1, 1, 2],
      'A frightened worker takes hostages inside LuthorCorp\'s plant, demanding answers about what happened to him.',
      'Lex trades places with the hostages and stays inside.',
      'Is offering yourself as a hostage bravery or arrogance?', 'Smallville'),
    m('Bugging his father', 'Season 2, Ep. 12', 'mask', [50, 10, 55, 60, 4], [-1, -1, -1],
      'Lex finds cameras hidden in his home and suspects Lionel. He hires a team to bug LuthorCorp\'s headquarters.',
      'The team turns burglars and takes Lionel and Martha Kent hostage. Lex calls it off too late.',
      'Do you own what the people you hire go on to do?', 'Smallville'),
    m('The locked room', 'Season 2, Ep. 18', 'mask', [20, 5, 35, 45, 4], [-1, -1, -1],
      'Lex\'s fiancee, Helen, finds a locked room in his mansion and demands to know what it hides.',
      'He admits he has been secretly investigating his best friend, Clark.',
      'Can you investigate a friend and still call it friendship?', 'Smallville'),
    m('The wire', 'Season 3, Ep. 21', 'mask', [35, 45, 70, 55, 4], [0, -1, 0],
      'The FBI wants evidence against Lionel. Lex meets his father wearing a wire. Lionel finds it and calls it betrayal.',
      'Lex says Lionel forced his hand by blaming him for the murders, and he had to protect himself.',
      'Is betraying your father justified when he betrayed you first?', 'Smallville'),
    m('Accepting the lie', 'Season 3, Ep. 22', 'face', [0, 60, 40, 55, 5], [0, 0, 1],
      'Clark offers to testify against Lionel. Lex guesses Clark knew his father killed his parents and kept quiet.',
      'Clark says he was worried about Lex, and Lex accepts the explanation.',
      'Does trusting someone who lies to you make you a fool?', 'Smallville'),
  ],
};
