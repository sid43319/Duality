import type { Moment } from '../../types';

type Scene = Pick<Moment, 'title' | 'when' | 'side' | 'impact' | 'setup' | 'choice' | 'q' | 'source'>
  & { still?: number };

// Only the v3 selection changes. New cards have no still until art is sourced.
// Existing cards retain their original image indices, even after a swap.
const additions: Record<string, { remove?: string; before: string; scene: Scene }> = {
  snape: {
    before: 'Lily',
    scene: {
      title: 'The prophecy', when: 'Before Harry’s birth', source: 'Half-Blood Prince, chapter 25 (book)',
      side: 'mask', impact: 5,
      setup: 'Snape overhears part of a prophecy about a child who could defeat Voldemort.',
      choice: 'He passes the fragment to Voldemort before he knows which family it will endanger.',
      q: 'What responsibility comes with giving a killer a target?',
    },
  },
  zuko: {
    remove: "Zhao's Agni Kai", before: 'The eclipse',
    scene: {
      title: 'Hiring the assassin', when: 'Book 3, Ep. 2', source: 'Avatar: The Last Airbender',
      side: 'mask', impact: 4,
      setup: 'Back home, Zuko fears that Aang survived the attack in Ba Sing Se.',
      choice: 'He hires an assassin to kill Aang and keep his survival secret.',
      q: 'Whose life is he willing to trade for his place at home?',
    },
  },
  hermione: {
    remove: 'Lost in the forest', before: 'Malfoy Manor',
    scene: {
      title: 'Staying with Harry', when: 'Deathly Hallows, chapter 15', source: 'Deathly Hallows (book)',
      side: 'face', impact: 3,
      setup: 'The search for Horcruxes has stalled. Ron wants to leave and asks Hermione to come with him.',
      choice: 'She stays with Harry and continues the search, even as Ron leaves.',
      q: 'How do you choose between two friends who need you?',
    },
  },
};

export function selectScenes(id: string, moments: Scene[]): Scene[] {
  const edit = additions[id];
  if (!edit) return moments;
  const selected = moments.filter(m => m.title !== edit.remove);
  const i = selected.findIndex(m => m.title === edit.before);
  if (i < 0 || (edit.remove && selected.length === moments.length)) throw new Error('Stale edit for ' + id);
  selected.splice(i, 0, edit.scene);
  return selected;
}
