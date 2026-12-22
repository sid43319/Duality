import type { Scores } from './scores';

// Overrides for the narrated acts, independent of the film stills.
// https://www.hp-lexicon.org/source/the-harry-potter-novels/gf/gf37/
// https://www.hp-lexicon.org/source/the-harry-potter-novels/pa/pa17/
export const bookSources: Record<string, string> = {
  'Rita in a jar': 'Goblet of Fire (book)',
  'One-legged stand': 'Prisoner of Azkaban (book)',
};

export const harryPotter: Scores = {
  draco: [
    ['The slur', [1,0,3,0,3, 4,0,4,0,1], 'Uses prejudice to humiliate a peer and defend his status.'],
    ['Potter Stinks', [1,0,3,0,3, 4,0,4,0,1], 'Turns a rival’s isolation into public entertainment.'],
    ['On the train', [2,0,3,0,3, 4,0,4,0,3], 'Retaliates against a defenseless spy after the threat has passed.'],
    // The assignment is coerced. The three ratings concern Draco's control over
    // the methods he devises. Fear alone does not establish impaired control.
    ['The necklace', [3,0,3,2,0, 4,1,3,0,4], 'Family and survival matter. Coercion constrains his options but he still chooses the method and exposes bystanders.'],
    ['Poisoned mead', [3,0,3,2,0, 4,1,4,0,4], 'A second indirect attempt after the first has already demonstrated the danger to others.'],
    ['The cabinet', [3,0,3,2,0, 4,1,3,0,3], 'Enables an armed incursion under credible threats without attributing every attacker’s act to him.'],
    ['A lowering wand', [0,1,2,2,0, 4,0,4,3,0], 'He does not cast the curse. Fear, relief and reluctance to kill are plausible. No completed defection or rescue.'],
    ['At the Manor', [0,1,2,2,0, 4,0,3,1,0], 'Withholds certainty, but recognition and intent are unclear. No assumption that he planned the escape.'],
    ['The diadem hunt', [1,0,3,1,0, 4,0,3,0,3], 'Attempts capture for advantage. Crabbe chooses the lethal fire independently.'],
  ],
  voldemort: [
    ['The Chamber opens', [4,0,4,0,2, 4,0,4,0,4], 'Targets children for their ancestry. The campaign makes others suffer by design.'],
    ['Blaming Hagrid', [3,0,4,0,0, 4,0,4,0,3], 'Engineers an innocent pupil’s expulsion to keep his own place. A lasting injustice without total control over Hagrid’s life.'],
    ['The Riddle house', [4,0,4,0,2, 4,0,4,0,4], 'Revenge extends to two grandparents and a framed uncle. No imminent danger.'],
    ['Hepzibah’s treasures', [4,0,4,0,0, 4,0,4,0,4], 'Uses trust and a vulnerable scapegoat to acquire trophies.'],
    ['Godric’s Hollow', [4,0,4,0,0, 4,0,4,0,4], 'A possible future rival poses no immediate threat. Killing Lily is a means to reach Harry.'],
    ['The spare', [4,0,4,0,0, 4,0,4,0,4], 'Disposes of an unwanted witness through an agent.'],
    ['An audience', [3,0,3,0,4, 4,0,4,0,4], 'Deliberate suffering and humiliation help reassert dominance.'],
    ['The Elder Wand', [4,0,4,0,0, 4,0,4,0,4], 'Kills someone he considers loyal for the supposed allegiance of a wand.'],
    ['One last offer', [1,0,4,0,1, 4,0,4,0,4], 'A deliberate attempt on Harry’s life. The fatal rebound harms the caster. Refusing remorse alone is not the offense.'],
  ],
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
    ['Rita in a jar', [2,2,2,3,1, 4,0,4,1,3], 'Uses captivity and blackmail to stop invasive reporting.'],
    ['Hats for the elves', [1,0,1,4,0, 4,0,3,1,2], 'Pursues freedom over the stated wishes of the elves.'],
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
