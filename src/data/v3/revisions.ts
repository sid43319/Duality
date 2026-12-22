import type { Moment } from '../../types';

type Scene = Pick<Moment, 'title' | 'when' | 'side' | 'impact' | 'setup' | 'choice' | 'q' | 'source'>
  & { still?: number };

// Only the v3 selection changes. New cards use stills numbered after the original moments, or none.
// Existing cards retain their original image indices, even after a swap.
const additions: Record<string, { remove?: string; before: string; scene: Scene }> = {
  euphemia: {
    before: 'The special zone',
    scene: {
      title: 'Keeping Zero’s secret', when: 'Stage 19', source: 'Code Geass', side: 'mask', impact: 3, still: 9,
      setup: 'On Kamine Island, Euphemia confirms that Zero is her brother Lelouch. She knows Zero killed their half-brother Clovis.',
      choice: 'She keeps his identity from the authorities, protecting her brother while he continues to lead the rebellion.',
      q: 'What does a sister owe the people her brother fights?',
    },
  },
  maul: {
    before: 'The offered blade',
    scene: {
      title: 'Betraying Daki', when: 'Chapter 10', source: 'Star Wars: Maul - Shadow Lord',
      side: 'mask', impact: 4, still: 11,
      setup: 'Maul and Jedi Master Daki fight Darth Vader together. Daki’s apprentice Devon faces two Inquisitors alone.',
      choice: 'Maul uses the Force to shove Daki toward Vader. Vader kills him.',
      q: 'Can you sacrifice an ally who never agreed to die?',
    },
  },
  frank: {
    remove: 'The park', before: 'The trap',
    scene: {
      title: 'Saving Donny', when: 'Season 1, Ep. 1', source: 'The Punisher', side: 'face', impact: 4, still: 7,
      setup: 'Frank’s coworkers try to bury Donny alive in wet concrete at the construction site.',
      choice: 'Frank kills the attackers with a sledgehammer and throws Donny a rope.',
      q: 'Did saving Donny require killing everyone who attacked him?',
    },
  },
  snape: {
    before: 'Lily',
    scene: {
      title: 'The prophecy', when: 'Before Harry’s birth', source: 'Half-Blood Prince, chapter 25 (book)',
      side: 'mask', impact: 5, still: 6,
      setup: 'Snape overhears part of a prophecy about a child who could defeat Voldemort.',
      choice: 'He passes the fragment to Voldemort before he knows which family it will endanger.',
      q: 'What responsibility comes with giving a killer a target?',
    },
  },
  zuko: {
    remove: "Zhao's Agni Kai", before: 'The eclipse',
    scene: {
      title: 'Hiring the assassin', when: 'Book 3, Ep. 2', source: 'Avatar: The Last Airbender',
      side: 'mask', impact: 4, still: 11,
      setup: 'Back home, Zuko fears that Aang survived the attack in Ba Sing Se.',
      choice: 'He hires an assassin to kill Aang and keep his survival secret.',
      q: 'Whose life is he willing to trade for his place at home?',
    },
  },
  hermione: {
    remove: 'Lost in the forest', before: 'Malfoy Manor',
    scene: {
      title: 'Staying with Harry', when: 'Deathly Hallows, chapter 15', source: 'Deathly Hallows (book)',
      side: 'face', impact: 3, still: 7,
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
  if (id === 'frank') {
    const war = selected.find(m => m.title === 'The war')!;
    war.setup = 'Frank survived the Central Park shooting that killed his family. The gangs he blames still walk free.';
  }
  const i = selected.findIndex(m => m.title === edit.before);
  if (i < 0 || (edit.remove && selected.length === moments.length)) throw new Error('Stale edit for ' + id);
  selected.splice(i, 0, edit.scene);
  return selected;
}
