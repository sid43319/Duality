/** Plain-English wording for the v3 results. Labels come from src/modelV3.ts; nothing here changes a score. */

export const IDENTITY: Record<string, string> = {
  'deliberate cruelty': 'Their worst choices were made to hurt. The suffering was part of the point.',
  'protective aims, harmful means': 'They act to protect others, and other people pay for the way they do it.',
  'instrumental harm': 'They harm people because it is useful. It is rarely personal.',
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
  'persistently dark': { name: 'No way back', line: 'The path starts dark and stays there.' },
  'sustained recovery': { name: 'The long way back', line: 'They fall, then climb out, and the last few choices hold.' },
  'final reversal': { name: 'One last turn', line: 'After a fall, a single choice at the very end points the other way.' },
  'sustained fall': { name: 'The fall', line: 'They start somewhere better, then go down and stay down.' },
  'unresolved fall': { name: 'Falling', line: 'They drop from somewhere better, and their story here ends before we know if they recover.' },
  'recorded shift': { name: 'A change of heart', line: 'The first choice is dark. Everything after it is not.' },
  'early turnaround': { name: 'An early turn', line: 'They leave a dark start behind early, and do not go back.' },
  'low variation': { name: 'Holding steady', line: 'From first choice to last, they barely move.' },
  'rising': { name: 'The climb', line: 'They end in a clearly better place than they began.' },
  'declining': { name: 'The slide', line: 'They end in a clearly darker place than they began.' },
  'mixed': { name: 'No straight line', line: 'They go up and down, with no single turning point.' },
};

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
