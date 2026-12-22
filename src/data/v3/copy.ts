/** Plain-English wording for the v3 results. Labels come from src/modelV3.ts; nothing here changes a score. */
import type { Step, Summary } from './histories';

/** Describe later restraint only when it appears in the same sequence as the harm. */
export function identityCopy(summary: Summary, steps: Step[]) {
  const label = summary.identity?.label;
  if (!label) return { name: 'Too little evidence', line: 'This story has fewer than three choices to judge.' };
  if (label === 'instrumental harm') {
    if (summary.journey?.pattern === 'persistently dark') {
      return { name: 'Ruthless methods', line: 'Again and again they use other people’s lives to get their way.' };
    }
    const active = steps.filter(t => t.reading.weight);
    const firstHarm = active.findIndex(t => t.reading.x >= 75 && t.reading.culpability > 25);
    if (summary.journey?.pattern === 'mixed' && firstHarm >= 0 &&
        active.slice(firstHarm + 1).filter(t => t.reading.x <= 25 && t.reading.light >= 65).length >= 2) {
      return { name: 'Harm and hesitation', line: 'They put others in danger to get what they want. Later, more than once, they stop short of doing harm.' };
    }
  }
  return { name: label, line: IDENTITY[label] };
}

export const IDENTITY: Record<string, string> = {
  'deliberate cruelty': 'Their worst choices were made to hurt. The suffering was part of the point.',
  'protective aims, harmful means': 'They act to protect others, and other people pay for the way they do it.',
  'instrumental harm': 'Most of the harm they do is a tool. It gets them something they want.',
  'harm driven by self-interest': 'Most of their harm comes from something they wanted, or could not bear to lose.',
  'mixed motives behind harm': 'They do serious harm, and no single motive explains it.',
  'self-sacrifice and cruelty': 'They give up a great deal for others, and at least once they meant to hurt someone.',
  'torn between self-interest and care': 'What they want for themselves keeps pulling against the people they care about.',
  'self-sacrificing protector': 'Again and again they protect other people, and take the cost on themselves.',
  'protective': 'They look after other people, and rarely hurt anyone to do it.',
  'compassion alongside serious harm': 'Real kindness and real harm sit side by side in the same record.',
  'inclined to protect': 'They lean toward helping others, with exceptions that matter.',
  'self-interested': 'Most of their choices are about themselves.',
  'mixed motives': 'Their choices pull in different directions, and few of them do serious harm.',
};

export const JOURNEY: Record<string, { name: string; line: string }> = {
  'persistently dark': { name: 'Persistently dark', line: 'The path starts dark and ends dark.' },
  'sustained recovery': { name: 'The long way back', line: 'They fall, then climb out, and the last few choices hold.' },
  'final reversal': { name: 'One last turn', line: 'After a fall, the ending points the other way.' },
  'sustained fall': { name: 'The fall', line: 'They reach somewhere better, then go down and stay down.' },
  'unresolved fall': { name: 'Falling', line: 'They drop from somewhere better, and the last choice we see is a dark one.' },
  'recorded shift': { name: 'A change of heart', line: 'The first choice is dark. Everything after it is not.' },
  'early turnaround': { name: 'An early turn', line: 'They leave a dark start behind early, and do not go back.' },
  'low variation': { name: 'Holding steady', line: 'From first choice to last, they barely move.' },
  'rising': { name: 'The climb', line: 'They end in a clearly better place than they began.' },
  'declining': { name: 'The slide', line: 'They end in a clearly darker place than they began.' },
  'mixed': { name: 'No straight line', line: 'They go up and down, with no single turning point.' },
};

/** Describe the range within a pattern using the same light and dark bands as journey(). */
export function journeyCopy(pattern: string, choices: Step[]) {
  if (pattern === 'mixed' && choices.every(t => t.reading.light >= 65)) {
    return { name: 'Consistently light', line: 'The choices vary, but even the lowest point stays on the light side.' };
  }
  if (pattern === 'final reversal' && choices.filter(t => t.reading.light <= 30).length === 1) {
    return { name: 'Back from one dark choice', line: 'One decision takes the path into darkness. The final choice returns it to the light.' };
  }
  return JOURNEY[pattern];
}

const TELLINGS: Record<string, string> = {
  book: 'Books', film: 'Films', anime: 'Anime', novel: 'Light novels',
  Nolan: 'Dark Knight films', DCAU: 'Animated series', Telltale: 'Telltale games',
  'Telltale vigilante': 'Telltale, as a vigilante', 'Telltale villain': 'Telltale, as a villain',
  Raimi: 'Raimi films', Amazing: 'Amazing Spider-Man', Spectacular: 'Spectacular Spider-Man', MCU: 'MCU films',
};
export const telling = (key: string) => TELLINGS[key] ?? key;

/** 'a, b and c' */
export const list = (items: string[]) =>
  items.length < 2 ? items.join('') : items.slice(0, -1).join(', ') + ' and ' + items[items.length - 1];
