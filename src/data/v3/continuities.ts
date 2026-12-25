import { summarize, type decision } from '../../modelV3';

// A scene's image source does not determine membership. Shared choices appear
// once in the overall profile and once in each applicable continuity.
const both = ['book', 'film'];
const book = ['book'];
const film = ['film'];
const original = ['original'];
const revised = ['revised'];
const shared = [...original, ...revised];
const groups: Record<string, Record<string, string[]>> = {
  magneto: {
    'The coin': shared,
    'Returning fire': shared,
    'Rogue’s place': original,
    'Turning Cerebro': original,
    'Leaving Raven': original,
    'A shot at Raven': revised,
    'The stadium': revised,
    'The camp': revised,
    'The magnetic field': revised,
    'Turning on Apocalypse': revised,
  },
  xavier: {
    'A second place': shared,
    'Holding Shaw': shared,
    'Moira’s memories': shared,
    'The barriers': original,
    'A volunteer': original,
    'Back to Cerebro': revised,
    'Raven’s choice': revised,
    'Behind the door': revised,
    'Giving memories back': revised,
  },
  wolverine: {
    'The well': shared,
    'Walking away': original,
    'A borrowed heartbeat': original,
    'Leaving Stryker': original,
    'Jean’s request': original,
    'Send me': original,
    'The shuttered school': revised,
    'An open mind': revised,
    'Against the metal': revised,
  },
  mystique: {
    'Leaving Charles': shared,
    'The assassination': original,
    'Senator Kelly': original,
    'A father’s voice': original,
    'The cure dart': original,
    'Getting them home': revised,
    'The gun in Paris': revised,
    'Lowering the gun': revised,
    'Opening the cage': revised,
    'Reaching Jean': revised,
  },
  bruce: {
    "The gun": ["Nolan"],
    "The execution": ["Nolan"],
    "Andrea": ["DCAU"],
    "The Joker, again": ["DCAU"],
    "Sonar": ["Nolan"],
    "Taking the blame": ["Nolan"],
    "A better world": ["DCAU"],
    "The Wayne legacy": ["Telltale"],
    "John Doe": ["Telltale"],
    "The Bat": ["Nolan"],
  },
  selina: {
    "The pearls": ["Nolan"],
    "The bar": ["Nolan"],
    "The trap": ["Nolan"],
    "The apple": ["Nolan"],
    "The tunnel": ["Nolan"],
    "Coming back": ["Nolan"],
  },
  alfred: {
    "The funeral": ["Nolan"],
    "The fire": ["Nolan"],
    "Burning the forest": ["Nolan"],
    "Rachel’s letter": ["Nolan"],
    "Walking out": ["Nolan"],
    "The café": ["Nolan"],
  },
  harvey: {
    "Big Bad Harv": ["DCAU"],
    "The campaign": ["Telltale"],
    "White knight": ["Nolan"],
    "The interrogation": ["Nolan"],
    "I am Batman": ["Nolan"],
    "Rachel": ["Nolan"],
    "The scar": ["DCAU"],
    "Turning on Bruce": ["Telltale"],
    "Gordon's son": ["Nolan"],
  },
  joker: {
    "A friend in Arkham": ["Telltale vigilante","Telltale villain"],
    "The vigilante": ["Telltale vigilante"],
    "Betrayed": ["Telltale villain"],
    "Joker's Favor": ["DCAU"],
    "Valestra": ["DCAU"],
    "Mad Love": ["DCAU"],
    "Two addresses": ["Nolan"],
    "The hospital": ["Nolan"],
    "The ferries": ["Nolan"],
  },
  peter: {
    "The thief": ["Raimi"],
    "Spider-Man no more": ["Raimi"],
    "The train": ["Raimi"],
    "The black suit": ["Raimi"],
    "Letting go": ["Spectacular"],
    "The lies": ["Spectacular"],
    "The promise": ["Amazing"],
    "The clock tower": ["Amazing"],
    "Cure them": ["MCU"],
    "Forget me": ["MCU"],
  },
  gwen: {
    "The jazz club": ["Raimi"],
    "The Bugle photos": ["Spectacular"],
    "Confronting Harry": ["Spectacular"],
    "The Thanksgiving kiss": ["Spectacular"],
    "Not like this": ["Spectacular"],
    "The graveside": ["Spectacular"],
    "Her father's daughter": ["Amazing"],
    "My choice": ["Amazing"],
  },
  norman: {
    "The experiment": ["Raimi"],
    "The festival": ["Raimi"],
    "The bridge": ["Raimi"],
    "Like a father": ["Raimi"],
    "Aunt May": ["Raimi"],
    "The father": ["Spectacular"],
    "The Goblin": ["Spectacular"],
    "The vanishing act": ["Spectacular"],
    "The inheritance": ["Amazing"],
  },
  eddie: {
    "Big brother": ["Spectacular"],
    "The Lizard": ["Spectacular"],
    "The blame": ["Spectacular"],
    "The symbiote": ["Spectacular"],
    "The hunt": ["Spectacular"],
    "The cleanser": ["Spectacular"],
  },
  ayanokoji: {
    "Fifty points": ["anime"],
    "Buying a point": ["anime"],
    "The island exam": ["anime"],
    "Kei": ["anime"],
    "The rooftop": ["anime"],
    "His father": ["anime"],
    "Ichinose's door": ["novel"],
    "The vote": ["novel"],
    "The confession": ["novel"],
  },
  ichinose: {
    "Facing down Ryuen": ["anime"],
    "Outcome one": ["anime"],
    "Helping Class C anyway": ["anime"],
    "Smiling through rumors": ["novel"],
    "Shut away": ["novel"],
    "The public confession": ["novel"],
  },
  kei: {
    "Borrowed boyfriend": ["anime"],
    "Denying the shove": ["anime"],
    "Revenge request": ["anime"],
    "Whatever you want": ["anime"],
    "Hiding the VIP": ["anime"],
    "The rooftop": ["anime"],
  },
  horikita: {
    "The free lunch": ["anime"],
    "Class A or nothing": ["anime"],
    "Splitting the cost": ["anime"],
    "Refusing the deal": ["anime"],
    "Needing allies": ["anime"],
  },
  kushida: {
    "Everyone's friend": ["anime"],
    "Off stage": ["anime"],
    "The threat": ["anime"],
    "Her old class": ["anime","novel"],
    "The leak": ["novel"],
    "Horikita": ["anime"],
  },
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
  if (['cg', 'sw', 'atla', 'dd', 'sv'].includes(universe)) return ['main'];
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
