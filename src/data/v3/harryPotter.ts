import type { Scores } from './scores';

// Overrides for the narrated acts, independent of the film stills.
// https://www.hp-lexicon.org/source/the-harry-potter-novels/gf/gf37/
// https://www.hp-lexicon.org/source/the-harry-potter-novels/pa/pa17/
export const bookSources: Record<string, string> = {
  'Rita in a jar': 'Goblet of Fire (book)',
  'One-legged stand': 'Prisoner of Azkaban (book)',
};

export const harryPotter: Scores = {
  snape: [
    ['The Death Eater', [2,0,4,0,0, 4,0,3,1,2], 'Voluntarily joins a violent movement. No specific killing inferred.'],
    ['The prophecy', [3,0,3,0,0, 4,0,3,0,3], 'Endangers a child by informing Voldemort. Foreseeable danger without knowing the target.'],
    ['Lily',          [0,2,3,4,0, 4,3,4,4,0], 'Selective loyalty and personal attachment.'],
    ['The classroom', [2,0,2,0,3, 4,0,4,0,2], 'Repeated humiliation of students.'],
    ['The tower',     [4,3,1,4,0, 4,3,4,3,1], 'Prior agreement matters for rights.'],
    ['The memories',  [0,3,1,4,0, 4,3,4,2,0], 'Reveals the truth to Harry.'],
  ],
  dumbledore: [
    ['Grindelwald', [2,0,4,2,0, 4,0,3,0,3], 'Plans domination under a public good rationale. Responsibility for the fatal blow is unknown.'],
    ['The Dursleys', [3,4,0,4,0, 4,2,3,0,1], 'Blood protection matters, but closer oversight was possible.'],
    ['The plan', [3,4,0,4,0, 4,2,4,1,3], 'Withholds crucial information while relying on Harry to face death. Timing spans books.'],
    ['The silence', [2,0,1,3,0, 4,1,3,1,1], 'Protective distance isolates Harry. Does not assign sole responsibility for Sirius.'],
    ['The ring', [0,0,4,0,0, 4,0,3,0,0], 'Private longing. The curse is neither willing sacrifice nor direct harm to others.'],
    ['His own death', [2,3,2,4,0, 4,3,4,3,1], 'Accepts death to protect Draco but places a burden on Snape.'],
  ],
  harry: [
    ['Sparing Pettigrew', [0,4,1,4,0, 4,0,3,1,0], 'Prevents a killing without knowing the later fallout.'],
    ['Sectumsempra', [3,0,3,0,0, 4,2,2,0,2], 'Responds to a threat with an unknown spell. Draco starts a torture curse in the book. No clear desire for suffering.'],
    ['Imperius in Gringotts', [1,3,1,4,0, 4,2,4,1,4], 'Overrides another mind in pursuit of a Horcrux.'],
    ['Crucio on Amycus', [3,0,3,1,4, 4,0,4,0,4], 'Intends pain as retaliation.'],
    ['Into the forest', [0,4,0,4,0, 4,4,4,4,0], 'Accepts death to protect others.'],
    ['Snapping the wand', [0,3,1,4,0, 4,1,4,2,0], 'Destroys a source of power instead of wielding it.'],
  ],
  hermione: [
    ['Hats for the elves', [1,0,1,4,0, 4,0,3,1,2], 'Pursues freedom over the stated wishes of the elves.'],
    ['Rita in a jar', [2,2,2,3,1, 4,0,4,1,3], 'Uses captivity and blackmail to stop invasive reporting.'],
    ['The jinxed list', [3,1,2,3,2, 4,0,4,0,3], 'Imposes an undisclosed physical punishment for betrayal.'],
    ['Wiping her parents', [2,3,1,4,0, 4,2,4,3,4], 'Protects family by overriding their memories and autonomy.'],
    ['Staying with Harry', [0,2,1,4,0, 4,0,4,2,0], 'Stands by a friend at personal cost.'],
    ['Malfoy Manor', [0,4,0,4,0, 3,4,4,4,0], 'Maintains a protective lie under torture.'],
  ],
  ron: [
    ['The chess game', [0,3,0,4,0, 4,3,4,3,0], 'Takes a dangerous hit so his friends can proceed.'],
    ['One-legged stand', [0,2,0,4,0, 4,2,4,4,0], 'Stands between Harry and an apparent killer.'],
    ['The cold shoulder', [2,0,4,0,1, 4,0,3,0,0], 'Withdraws support during a dangerous tournament.'],
    ['Flaunting Lavender', [1,0,4,0,1, 4,0,3,0,0], 'Dismisses Hermione’s distress. Dating itself is not an injury.'],
    ['Leaving the tent', [2,0,4,1,0, 3,1,3,1,0], 'The locket impairs judgment without removing agency.'],
    ['Destroying the locket', [0,4,1,4,0, 4,3,4,3,0], 'Faces personal fears to destroy the Horcrux.'],
  ],
};
