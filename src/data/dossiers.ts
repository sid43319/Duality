/**
 * The quick-read profile. Everything here is plain words about the story; scores stay with the scenes.
 * A character without an entry still gets the long scene-by-scene page.
 */
export interface Dossier {
  /** Two or three sentences for someone who has never heard of them. */
  who: string;
  facts: [label: string, value: string][];
  /** What they are remembered for, in story order. */
  known: { text: string; good: boolean; scene?: string }[];
  /** Answered only from things they really did. */
  would: { ask: string; answer: 'Yes' | 'No' | 'Once'; why: string; scene: string }[];
  turning: { scene: string; line: string };
  people: [id: string, line: string][];
  like: [id: string, why: string][];
  /** The best argument each way. */
  defence: string;
  charge: string;
}

export const DOSSIERS: Record<string, Dossier> = {
  anakin: {
    who: 'Anakin is a slave boy who grows up to be one of the strongest Jedi of his time. He keeps dreaming that his wife will die. His friend Palpatine, secretly a Sith Lord, promises to save her. So Anakin turns on the Jedi and becomes Darth Vader.',
    facts: [['Home', 'Tatooine'], ['Trained by', 'Obi-Wan Kenobi'], ['Biggest fear', 'Losing the people he loves'], ['Start with', 'Revenge of the Sith']],
    known: [
      { text: 'Won a podrace at nine and earned his freedom', good: true },
      { text: 'Killed a whole Tusken camp to avenge his mother', good: false, scene: 'The Tusken camp' },
      { text: 'Trained Ahsoka, and cleared her name', good: true, scene: 'Letting Ahsoka go' },
      { text: 'Led the attack on the Jedi Temple', good: false, scene: 'The Temple' },
      { text: 'Killed the Emperor to save his son', good: true, scene: 'His son' },
    ],
    would: [
      { ask: 'Die for someone he loves?', answer: 'Yes', why: 'He gives his life to save Luke.', scene: 'His son' },
      { ask: 'Betray his friends?', answer: 'Yes', why: 'He leads soldiers into the Temple he grew up in.', scene: 'The Temple' },
      { ask: 'Spare a beaten enemy?', answer: 'No', why: 'Dooku is unarmed. Anakin kills him anyway.', scene: 'Dooku' },
      { ask: 'Let someone go?', answer: 'Once', why: 'He lets Ahsoka walk away. He never manages it again.', scene: 'Letting Ahsoka go' },
    ],
    turning: { scene: 'The Temple', line: 'The moment Anakin becomes Vader' },
    people: [
      ['obiwan', 'His teacher, and close to a brother'],
      ['palpatine', 'The friend who was using him all along'],
      ['luke', 'The son who still believed in him'],
      ['mace', 'The Jedi who never fully trusted him'],
    ],
    like: [
      ['harvey', 'Loses the woman he loves, then turns on everyone he blames.'],
      ['eddie', 'Love that turned into rage at someone he saw as a brother.'],
      ['frank', 'Lost his family, and answered it with killing.'],
    ],
    defence: 'He was born a slave, lost his mother and was worked on for years by the most dangerous liar in the galaxy. When it counted, he still chose his son.',
    charge: 'Nobody forced his hand at the Temple. He knew those people. Then he served the Empire for two decades, and saving one person does not bring any of them back.',
  },
};
