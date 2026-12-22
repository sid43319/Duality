import type { Ratings } from '../../modelV3';

// Harm, benefit, self-interest, benevolence, malice | agency, necessity, awareness, sacrifice, rights.
type Scores = Record<string, [title: string, ratings: Ratings, rationale: string][]>;

export const starWars: Scores = {
  palpatine: [
    ['The kindly senator', [1,1,4,0,0, 4,0,4,0,2], 'Grooms Anakin for future influence.'],
    ['The blockade', [3,0,4,0,0, 4,0,4,0,4], 'Engineers a crisis to gain office.'],
    ['Both sides', [4,0,4,0,1, 4,0,4,0,4], 'War serves his power.'],
    ['Order 66',   [4,0,4,0,2, 4,0,4,0,4], 'Eliminates rivals by mass killing.'],
    ['The Empire', [3,0,4,0,0, 4,0,4,0,4], 'Consolidates rule through loss of freedom.'],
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
  maul: [
    ['Duel of the Fates', [4,0,3,0,3, 4,0,4,1,2], 'Kills an opponent and taunts his apprentice.'],
    ['The bait', [4,0,4,0,3, 4,0,4,0,4], 'Murders villagers for a private vendetta.'],
    ['Taking Mandalore', [4,0,4,0,1, 4,0,4,2,3], 'Uses a duel and a puppet to seize power.'],
    ['Satine', [4,0,4,0,4, 4,0,4,0,4], 'Kills specifically to inflict grief.'],
    ['Cast aside', [1,0,4,0,1, 4,3,4,1,0], 'Fights for survival against his former master.'],
    ['The warning', [2,1,4,2,1, 4,1,4,1,2], 'Offers real information but attacks after refusal.'],
    ['The offered blade', [0,4,3,3,0, 4,3,4,2,0], 'Rescues a future ally and offers revenge.'],
    ['Crimson Dawn', [1,1,4,1,0, 4,0,3,0,1], 'Elevates a subordinate to serve his interests.'],
    ['The old master', [4,0,4,0,2, 4,0,4,0,4], 'Blinds an ally to gain an apprentice.'],
    ['Twin Suns', [1,0,4,0,2, 4,0,4,3,1], 'Initiates a final duel. His own death is not harm to others.'],
  ],
  dooku: [
    ['The offer', [1,1,4,1,0, 4,0,4,0,2], 'Uses selective truth to recruit a captive.'],
    ['Arena duel', [4,0,4,0,1, 4,1,4,1,2], 'Maims an opponent and endangers others to escape.'],
    ['Silence or free', [2,0,4,0,0, 4,0,4,0,4], 'Authorizes murder to prevent disclosure.'],
    ['Abandoning Ventress', [3,0,4,0,1, 4,0,4,0,4], 'Orders an attack on his own apprentice.'],
    ['Last duel', [2,0,4,0,1, 4,1,4,1,1], 'Fights for the plan before his own betrayal.'],
  ],
  luke: [
    ['Leaving the farm', [0,1,3,2,0, 4,0,3,2,0], 'Pursues a new life and commits to service.'],
    ['Leaving Dagobah', [1,1,1,4,0, 4,2,2,3,0], 'Risks training and safety for his friends.'],
    ['Let go', [0,1,2,3,0, 4,3,4,4,0], 'Risks death to reject complicity.'],
    ['Surrender', [0,2,2,4,0, 4,2,4,4,0], 'Offers himself to reach his father.'],
    ['Rage', [3,0,2,3,2, 4,1,4,1,2], 'Protective anger drives a maiming blow.'],
    ['I am a Jedi', [0,4,1,4,0, 4,3,4,4,0], 'Spares his father at risk of death.'],
  ],
  mace: [
    ['Too old to train', [1,0,1,3,0, 4,1,3,0,0], 'Refuses training out of concern about risk.'],
    ['Jango Fett', [4,2,1,3,0, 4,3,4,2,0], 'Uses lethal force in battle.'],
    ['Not a Master', [1,0,1,2,0, 4,1,3,0,0], 'Withholds rank without depriving Anakin of a right.'],
    ['Spy on the Chancellor', [2,1,1,3,0, 4,2,4,1,2], 'Asks for surveillance despite divided loyalties.'],
    ['Too dangerous to live', [1,0,1,4,0, 4,2,4,3,3], 'Attempts summary execution. The blow never lands.'],
  ],
  obiwan: [
    ['The promise', [0,3,1,4,0, 4,0,3,3,0], 'Accepts responsibility for a child.'],
    ['Deception', [2,3,0,4,0, 4,2,4,2,2], 'Accepts foreseeable grief to preserve cover.'],
    ['Satine', [0,1,1,3,0, 4,0,4,1,0], 'Offers comfort and rejects revenge.'],
    ['Mustafar', [3,0,2,2,0, 4,1,4,1,1], 'Leaves suffering unrelieved. Mercy and avoidance are both plausible.'],
    ['Certain point of view', [2,1,2,3,0, 4,0,4,0,2], 'Scores the initial concealment of parentage.'],
    ['Struck down', [0,4,0,4,0, 4,3,4,4,0], 'Accepts death so the others can escape.'],
  ],
  yoda: [
    ['Fear is the path', [1,1,0,3,0, 4,1,3,0,0], 'Warns a frightened child about danger.'],
    ['Armies of the Republic', [3,4,1,4,0, 4,3,3,2,2], 'Leads troops into danger to rescue others.'],
    ['Destiny', [0,1,3,2,0, 4,0,3,1,0], 'Accepts personal darkness to better govern himself.'],
    ['Order 66', [4,0,4,0,0, 4,4,4,0,0], 'Kills to survive an immediate attack.'],
    ['Retreat from Sidious', [0,1,3,2,0, 4,3,3,2,0], 'Survival preserves a chance to help later.'],
    ['The reluctant teacher', [0,2,0,4,0, 4,0,4,1,0], 'Warns Luke and respects his choice.'],
  ],
};
