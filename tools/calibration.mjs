// Editorial pilot. Each row references an existing choice by exact title.
// Harm, benefit, self-interest, benevolence, malice | agency, necessity, awareness, sacrifice, rights.
// Additional v3 evidence, independent of the published ten illustrated moments.
// https://www.anica.jp/anime/59/code-geass-hangyaku-no-lelouch-r2 (Turn 22)
export const hostages = {
  title: 'The hostage vote', when: 'Ep. 22', source: 'Code Geass R2', side: 'mask', impact: 4,
  setup: 'The United Federation of Nations wants to limit Britannia’s voting power so it cannot command a majority alone.',
  choice: 'Lelouch has Suzaku take the leaders hostage instead of accepting a limit or negotiating further.',
  q: 'Can a vote under threat ever give someone authority?',
};

export const cases = {
  clark: [
    ['The bridge',       [0,4,0,4,0, 4,4,4,1,0], 'Protects a stranger at risk of exposure.'],
    ['Breaking Lex out', [1,3,1,4,0, 4,3,3,2,1], 'Risks his secret for Lex.'],
    ['The covenant',     [0,4,2,4,0, 4,4,4,4,0], 'Love and fear of losing his father can coexist.'],
  ],
  joker: [
    ['A friend in Arkham',[0,2,3,3,0, 4,0,3,1,0], 'Offers help and wants friendship in return.'],
    ['The vigilante', [3,1,3,3,1, 4,1,2,2,3], 'Imitates Batman with poor judgment. Alternative route.'],
    ['Betrayed',      [2,0,4,0,3, 4,0,4,0,2], 'Retaliates against Bruce. Alternative route.'],
    ["Joker's Favor", [2,0,3,0,4, 4,0,4,0,3], 'Extends terror for years for a slight.'],
    ['Valestra',      [4,0,4,0,2, 4,0,4,0,4], 'Killing is clear, enjoyment is inferred.'],
    ['Mad Love',      [3,0,4,0,3, 4,0,4,0,3], 'Punishes Harley for challenging his pride.'],
    ['Two addresses', [4,0,3,0,4, 4,0,4,0,4], 'Engineers a lethal dilemma.'],
    ['The hospital',  [3,0,3,0,4, 4,0,4,1,4], 'Terror and destruction without assuming a death toll.'],
    ['The ferries',   [2,0,4,0,4, 4,0,4,0,4], 'Coercion even though the passengers refuse.'],
  ],
  palpatine: [
    ['The kindly senator', [1,1,4,0,0, 4,0,4,0,2], 'Grooms Anakin for future influence.'],
    ['The blockade', [3,0,4,0,0, 4,0,4,0,4], 'Engineers a crisis to gain office.'],
    ['Both sides', [4,0,4,0,1, 4,0,4,0,4], 'War serves his power.'],
    ['Order 66',   [4,0,4,0,2, 4,0,4,0,4], 'Eliminates rivals by mass killing.'],
    ['The Empire', [3,0,4,0,0, 4,0,4,0,4], 'Consolidates rule through loss of freedom.'],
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
  anakin: [
    ['Leaving his mother', [1,0,4,1,0, 3,1,2,2,0], 'A child accepts freedom despite separation.'],
    ['The Tusken camp', [4,0,4,0,4, 4,0,4,0,4], 'Grief motivates revenge against the whole camp.'],
    ['The vision on Mortis', [2,0,3,4,0, 3,1,2,2,2], 'Manipulation clouds judgment while he tries to avert the vision.'],
    ['Letting Ahsoka go', [0,3,1,4,0, 4,3,4,2,0], 'Clears her name and respects her choice.'],
    ['Dooku', [4,0,3,1,2, 4,0,4,0,4], 'Follows pressure to execute a disarmed captive.'],
    ['The Temple',        [4,0,4,2,1, 4,0,4,1,4], 'Fear for Padme does not remove control.'],
    ['Mustafar',          [3,0,4,0,2, 4,0,4,0,4], 'Assault follows perceived betrayal.'],
    ['Not your failure', [1,0,3,0,1, 4,0,3,0,0], 'Scores the rejection of his former identity, excluding earlier violence. Motive disputed.'],
    ['Malachor',          [3,0,4,0,2, 4,0,4,0,3], 'Rejects the chance to disengage.'],
    ['His son',           [4,4,0,4,0, 4,4,4,4,0], 'Lethal intervention to save Luke.'],
  ],
  zuko: [
    ['The war meeting', [0,1,0,4,0, 4,3,3,2,0], 'Speaks for the soldiers. Punishment is imposed.'],
    ['The crypt',       [3,0,4,0,0, 4,0,4,0,3], 'Chooses restoration over loyalty to Iroh.'],
    ['The eclipse',     [0,2,1,4,0, 4,3,4,3,0], 'Rejects his position to help the Avatar.'],
    ['The apology',     [1,3,1,4,0, 4,4,4,3,0], 'Protects people who rejected him.'],
    ['The lightning',   [0,4,0,4,0, 4,4,4,4,0], 'Interposes himself for Katara.'],
  ],
  bruce: [
    ['The execution',     [3,4,1,4,0, 4,2,3,3,1], 'Escape endangers others while he rescues Ducard.'],
    ['Sonar',             [1,3,0,4,0, 4,2,4,1,3], 'Mass surveillance despite safeguards.'],
    ['Taking the blame',  [1,2,0,4,0, 4,1,3,3,2], 'Protects trust through deception.'],
    ['The Bat',           [0,4,1,4,0, 4,4,4,3,0], 'Saves Gotham and leaves the role.'],
  ],
  ayanokoji: [
    ['Fifty points', [0,0,4,0,0, 4,0,4,0,0], 'Conceals ability for privacy.'],
    ['Kei',          [3,1,4,0,0, 4,0,4,0,3], 'Engineers psychological harm for leverage.'],
    ['The vote',     [2,1,4,1,0, 4,1,4,0,1], 'Redirects expulsion to protect himself.'],
  ],
  snape: [
    ['Lily',          [0,2,3,4,0, 4,3,4,4,0], 'Selective loyalty and personal attachment.'],
    ['The classroom', [2,0,2,0,3, 4,0,4,0,2], 'Repeated humiliation of students.'],
    ['The tower',     [4,3,1,4,0, 4,3,4,3,1], 'Prior agreement matters for rights.'],
    ['The memories',  [0,3,1,4,0, 4,3,4,2,0], 'Reveals the truth to Harry.'],
  ],
};
