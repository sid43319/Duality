import type { Scores } from './scores';

// Additional v3 evidence, independent of the published ten illustrated moments.
// https://www.anica.jp/anime/59/code-geass-hangyaku-no-lelouch-r2 (Turn 22)
export const hostages = {
  title: 'The hostage vote', when: 'Ep. 22', source: 'Code Geass R2', side: 'mask', impact: 4, still: 11,
  setup: 'The United Federation of Nations wants to limit Britannia’s voting power so it cannot command a majority alone.',
  choice: 'Lelouch has Suzaku take the leaders hostage instead of accepting a limit or negotiating further.',
  q: 'Can a vote under threat ever give someone authority?',
} as const;

export const codeGeass: Scores = {
  euphemia: [
    ['Cease fire', [0,3,0,4,0, 4,3,4,0,0], 'Uses legitimate authority to stop an immediate threat at the cost of anonymity.'],
    ['The hotel', [0,3,0,4,0, 4,3,4,4,0], 'Exposes herself to lethal danger to divert the captors from another hostage.'],
    ['Rescuing Cornelia', [1,3,2,3,0, 4,2,3,1,0], 'Protects a life through armed intervention. Family loyalty and the risks passed to a pilot both count.'],
    ['Her knight', [0,2,1,4,0, 4,0,4,1,0], 'Challenges exclusion and backs someone she cares about. An appointment does not undo the occupation.'],
    ['In the crossfire', [0,1,1,4,0, 4,2,3,4,1], 'Attempts to save Suzaku at mortal risk. Credit the attempt without assuming she prevented the strike.'],
    ['Keeping Zero’s secret', [1,2,2,3,0, 4,1,2,2,2], 'Protects her brother by withholding information as a public official. She cannot know the cost of the fighting to come.'],
    ['The special zone', [0,2,1,4,0, 4,0,4,1,0], 'Proposes concrete civil recognition inside a limited area. Neither liberation nor the later massacre is an intended result.'],
    ['The succession', [0,2,1,4,0, 4,0,4,3,0], 'Gives up dynastic power for reconciliation, with Nunnally’s future a personal concern.'],
    ['The forced order', [4,0,0,0,0, 0,0,4,0,4], 'Devastating harm under total compulsion. No motive or voluntary choice attributed to her. Excluded from all personal scores.'],
  ],
  lelouch: [
    ['The schoolboy', [0,2,3,3,0, 4,2,3,1,1], 'Concealment protects both siblings.'],
    ['The contract', [4,1,4,1,0, 4,2,4,1,4], 'Immediate threat, but a nonlethal command seems possible.'],
    ['Clovis', [4,1,4,2,2, 4,0,4,1,4], 'Personal revenge overlaps with opposition to the massacre.'],
    ['Narita',            [4,1,3,3,0, 4,1,3,1,3], 'Civilian risk was foreseeable.'],
    ['Shirley forgets',   [3,1,2,3,0, 4,1,4,2,4], 'Protective intent is disputed. Shirley loses autonomy.'],
    ['Euphie', [4,2,3,3,0, 4,3,4,3,2], 'Scores the deliberate shooting during the massacre, excluding the accidental command.'],
    ['One million Zeros', [0,4,2,4,0, 4,3,4,2,0], 'Secures safe passage through deception of the authorities.'],
    ['The Geass Order',   [4,0,4,1,3, 4,0,4,0,4], 'Revenge reaches noncombatants.'],
    ['Tomorrow', [4,4,2,4,0, 4,4,4,2,3], 'Stops forced merging at the cost of his parents.'],
    [hostages.title, [2,0,3,2,0, 4,0,4,0,4], 'Coercion secures control. A future peace motive is inferred. No pleasure in terror assumed.'],
    ['Zero Requiem',      [1,4,1,4,0, 4,2,4,4,1], 'Public sacrifice only. Lasting peace remains uncertain.'],
  ],
  kallen: [
    ['The sickly heiress', [0,1,2,3,0, 4,2,4,2,1], 'Conceals her identity to protect the resistance.'],
    ['Choosing Zero', [1,2,1,4,0, 4,2,3,3,0], 'Commits to fighting for others without knowing her leader.'],
    ['Her mother', [0,2,1,4,0, 4,0,4,1,0], 'Offers support after understanding her mother.'],
    ['Zero is Lelouch', [1,0,3,1,0, 4,1,3,1,0], 'Withdraws trust after a deception.'],
    ['You must live', [1,0,3,1,0, 4,3,3,1,0], 'Leaves under threat at his urging.'],
    ['Guren against Lancelot', [3,2,1,4,0, 4,3,4,4,0], 'Fights a military opponent without knowing the plan.'],
  ],
  shirley: [
    ["Her father's death", [0,0,4,0,0, 4,0,2,0,0], 'Seeking comfort in grief imposes no moral injury.'],
    ["Zero's face", [3,2,2,4,0, 4,1,4,2,3], 'Shoots to keep Lelouch safe despite alternatives.'],
    ['Refusing Mao', [0,4,1,4,0, 3,4,4,2,0], 'Resists manipulation and spares Lelouch.'],
    ['Forgiving him', [0,2,1,4,0, 4,0,4,2,0], 'Extends forgiveness despite personal loss.'],
    ['Falling again', [0,1,2,3,0, 4,0,3,0,0], 'Offers reassurance. Her death is not a chosen cost.'],
  ],
  suzaku: [
    ['His father', [4,3,1,4,0, 3,2,3,2,4], 'A child tries to end the war by killing his father.'],
    ['Honorary Britannian', [0,1,1,3,0, 4,0,4,1,0], 'Defends limits on conduct.'],
    ["Euphie's knight", [0,3,1,4,0, 4,0,4,3,0], 'Works for peace alongside Euphemia.'],
    ['The trade', [3,1,4,1,2, 4,0,4,2,2], 'Exchanges a friend for advancement after a loss.'],
    ['F.L.E.I.J.A.', [4,0,0,0,0, 0,0,4,0,4], 'Compelled firing only. No voluntary motive assigned.'],
    ['The new Zero', [4,4,0,4,0, 4,2,4,4,1], 'Consensual plan for peace at the cost of his identity.'],
  ],
};
