// Editorial pilot. Each row references an existing choice by exact title.
// Harm, benefit, self-interest, benevolence, malice | agency, necessity, awareness, sacrifice, rights.
export const cases = {
  clark: [
    ['The bridge',       [0,4,0,4,0, 4,4,4,1,0], 'Protects a stranger at risk of exposure.'],
    ['Breaking Lex out', [1,3,1,4,0, 4,3,3,2,1], 'Risks his secret for Lex.'],
    ['The covenant',     [0,4,2,4,0, 4,4,4,4,0], 'Love and fear of losing his father can coexist.'],
  ],
  joker: [
    ['Two addresses', [4,0,3,0,4, 4,0,4,0,4], 'Engineers a lethal dilemma.'],
    ['The hospital',  [3,0,3,0,4, 4,0,4,1,4], 'Terror and destruction without assuming a death toll.'],
    ['The ferries',   [2,0,4,0,4, 4,0,4,0,4], 'Coercion even though the passengers refuse.'],
  ],
  palpatine: [
    ['Both sides', [4,0,4,0,1, 4,0,4,0,4], 'War serves his power.'],
    ['Order 66',   [4,0,4,0,2, 4,0,4,0,4], 'Eliminates rivals by mass killing.'],
    ['The Empire', [3,0,4,0,0, 4,0,4,0,4], 'Consolidates rule through loss of freedom.'],
  ],
  lelouch: [
    ['Narita',            [4,1,3,3,0, 4,1,3,1,3], 'Civilian risk was foreseeable.'],
    ['Shirley forgets',   [3,1,2,3,0, 4,1,4,2,4], 'Protective intent is disputed. Shirley loses autonomy.'],
    ['One million Zeros', [0,4,2,4,0, 4,3,4,2,0], 'Secures safe passage through deception of the authorities.'],
    ['The Geass Order',   [4,0,4,1,3, 4,0,4,0,4], 'Revenge reaches noncombatants.'],
    ['Zero Requiem',      [1,4,1,4,0, 4,2,4,4,1], 'Public sacrifice only. Lasting peace remains uncertain.'],
  ],
  anakin: [
    ['Letting Ahsoka go', [0,3,1,4,0, 4,3,4,2,0], 'Clears her name and respects her choice.'],
    ['The Temple',        [4,0,4,2,1, 4,0,4,1,4], 'Fear for Padme does not remove control.'],
    ['Mustafar',          [3,0,4,0,2, 4,0,4,0,4], 'Assault follows perceived betrayal.'],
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
