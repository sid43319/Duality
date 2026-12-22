import { summarize, type decision } from '../../modelV3';

// A scene's image source does not determine membership. Shared choices appear
// once in the overall profile and once in each applicable continuity.
const both = ['book', 'film'];
const book = ['book'];
const film = ['film'];
const groups: Record<string, Record<string, string[]>> = {
  harry: {
    'Sparing Pettigrew': both, Sectumsempra: both, 'Imperius in Gringotts': both,
    'Crucio on Amycus': book, 'Into the forest': both, 'Snapping the wand': film,
  },
  hermione: {
    'Hats for the elves': book, 'Rita in a jar': book, 'The jinxed list': book,
    'Staying with Harry': both, 'Wiping her parents': both, 'Malfoy Manor': both,
  },
  ron: {
    'The chess game': both, 'One-legged stand': book, 'The cold shoulder': both,
    'Flaunting Lavender': both, 'Leaving the tent': both, 'Destroying the locket': both,
  },
};

export function memberships(id: string, title: string, universe: string): string[] {
  if (groups[id]) {
    const keys = groups[id][title];
    if (!keys) throw new Error('Missing continuity for ' + id + ': ' + title);
    return keys;
  }
  if (universe === 'hp') return book;
  if (['cg', 'sw', 'atla', 'dd'].includes(universe)) return ['main'];
  throw new Error('Declare continuities before migrating ' + id);
}

type Entry = { reading: ReturnType<typeof decision>; continuities: string[] };
export function summarizeTimelines(timeline: Entry[]) {
  const groups = new Map<string, Entry['reading'][]>();
  for (const { reading, continuities } of timeline) {
    if (!continuities.length || new Set(continuities).size !== continuities.length) {
      throw new Error('Invalid scene continuities');
    }
    for (const key of continuities) {
      if (!groups.has(key)) groups.set(key, []);
      groups.get(key)!.push(reading);
    }
  }
  const continuity = groups.size > 1 ? 'pooled' : 'single';
  const byContinuity = Object.fromEntries([...groups].map(([key, group]) => [key, summarize(group)]));
  return { continuity, byContinuity, summary: summarize(timeline.map(t => t.reading), continuity) };
}
