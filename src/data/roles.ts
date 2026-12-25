/**
 * What someone who knows nothing about the model needs first: one plain label and one plain sentence.
 * The label is an editorial pick, because a score cannot see what a story is about. tools/check-roles.mjs
 * keeps every pick inside the limits below, so a label can never contradict the scores.
 */
export const ROLES = {
  pure: { name: 'Pure good', one: 'Pure good', line: 'Almost never hurt anyone' },
  hero: { name: 'Hero', one: 'Hero', line: 'Mostly do right, at a price' },
  redeemed: { name: 'Redeemed', one: 'Redeemed', line: 'Did real harm, then changed' },
  antihero: { name: 'Antihero', one: 'Antihero', line: 'Good reasons, brutal methods' },
  grey: { name: 'Morally grey', one: 'Morally grey', line: 'Hard to call either way' },
  fallen: { name: 'Fallen', one: 'Fallen hero', line: 'Started good, lost it' },
  villain: { name: 'Villain', one: 'Villain', line: 'Hurt people to get their way' },
  monster: { name: 'Monster', one: 'Monster', line: 'Nothing holds them back' },
} as const;
export type Role = keyof typeof ROLES;

/** Lightest row first. Each entry is [character, role, who they are in one sentence]. */
export const CAST: [id: string, role: Role, hook: string][] = [
  ['euphemia', 'pure', 'A princess who tries to end a war by sharing power.'],
  ['gwen', 'pure', 'The smartest person in the room, and the bravest friend in it.'],
  ['jonathan', 'pure', 'A farmer who raises the most powerful boy on Earth to be kind.'],
  ['shirley', 'pure', 'An ordinary girl who loves someone hiding a terrible secret.'],
  ['luke', 'pure', 'A farm boy who refuses to give up on his father.'],

  ['obiwan', 'hero', 'A loyal Jedi who loses nearly everyone and keeps going.'],
  ['peter', 'hero', 'A kid who learns the hard way what his power is for.'],
  ['bruce', 'hero', 'An orphan who fights crime every night and refuses to kill.'],
  ['aang', 'hero', 'A boy who has to end a war without becoming a killer.'],
  ['katara', 'hero', 'A healer who will fight anyone who hurts her people.'],
  ['harry', 'hero', 'An orphan who walks to his own death to save his friends.'],
  ['ron', 'hero', 'The best friend who leaves once, and comes back.'],
  ['hermione', 'hero', 'The brightest witch of her age, and more ruthless than she looks.'],
  ['clark', 'hero', 'A boy with godlike powers who mostly wants to be normal.'],
  ['chloe', 'hero', 'A reporter who learns the biggest secret in town and keeps it.'],
  ['kallen', 'hero', 'A quiet schoolgirl by day, a rebel pilot by night.'],
  ['yoda', 'hero', 'The wisest Jedi, who still missed the enemy in front of him.'],
  ['mace', 'hero', 'A strict Jedi Master who would break the rules to stop a Sith.'],
  ['xavier', 'hero', 'A teacher who shelters mutants and sometimes edits their minds.'],
  ['ichinose', 'hero', 'A class leader so kind that people use it against her.'],
  ['horikita', 'hero', 'A cold loner who learns to lead by trusting people.'],
  ['ahsoka', 'hero', 'The apprentice who left the Jedi and never stopped acting like one.'],
  ['toph', 'hero', 'A blind girl everyone calls helpless. She is the strongest earthbender alive.'],
  ['alfred', 'hero', 'A butler who raises an orphan, then has to watch him become Batman.'],

  ['zuko', 'redeemed', 'A banished prince who switches sides to help the boy he hunted.'],
  ['iroh', 'redeemed', 'A feared general who lost his son and chose peace.'],
  ['snape', 'redeemed', 'A cruel teacher who secretly spent his life making up for one mistake.'],
  ['selina', 'redeemed', 'A thief who sells out Batman to save herself, then comes back for him.'],

  ['wolverine', 'antihero', 'A loner with claws who keeps taking the hit for other people.'],
  ['matt', 'antihero', 'A blind lawyer who beats criminals at night and hates that he likes it.'],
  ['suzaku', 'antihero', 'A soldier who wants to change a cruel empire from the inside.'],
  ['lelouch', 'antihero', 'A prince who builds a kinder world by becoming its worst villain.'],
  ['mystique', 'antihero', 'A shapeshifter fighting for the right to live in her own skin.'],
  ['frank', 'antihero', 'A father whose family was murdered. He kills everyone responsible.'],

  ['dumbledore', 'grey', 'A beloved headmaster who raises a boy knowing he may have to die.'],
  ['kei', 'grey', 'A bullied girl who fakes being popular so nobody hurts her again.'],
  ['lana', 'grey', 'The girl next door who is tired of being lied to.'],
  ['ayanokoji', 'grey', 'A genius raised to win, who treats people like chess pieces.'],
  ['draco', 'grey', 'A bully told to kill, who finds out he cannot do it.'],
  ['elektra', 'grey', 'A trained killer who loves a man that refuses to kill.'],

  ['lex', 'fallen', 'A lonely rich kid who wanted to be good, and gave up.'],
  ['harvey', 'fallen', 'The honest lawyer who was meant to save the city.'],
  ['eddie', 'fallen', 'A loyal best friend, until jealousy found a suit that fit.'],
  ['anakin', 'fallen', 'A gifted Jedi so scared of losing people that he destroyed everything he loved.'],

  ['fisk', 'villain', 'A crime lord who truly believes he is saving his city.'],
  ['kushida', 'villain', 'The nicest girl in class. It is an act.'],
  ['maul', 'villain', 'A boy raised as a weapon, who lives only for revenge.'],
  ['magneto', 'villain', 'A Holocaust survivor who will do anything so it never happens to mutants.'],
  ['norman', 'villain', 'A brilliant father with something laughing behind his eyes.'],
  ['dooku', 'villain', 'A noble Jedi who left the Order and started a war.'],
  ['azula', 'villain', 'A perfect princess who rules through fear, even at home.'],
  ['grievous', 'villain', 'A warrior rebuilt as a machine who collects the swords of dead Jedi.'],

  ['joker', 'monster', 'A killer who only wants to prove everyone is as broken as he is.'],
  ['palpatine', 'monster', 'A smiling politician who murders his way to ruling the galaxy.'],
  ['voldemort', 'monster', 'A wizard so afraid of dying that he tore his own soul apart.'],
];
export const ROLE_OF = Object.fromEntries(CAST.map(([id, role]) => [id, role])) as Record<string, Role>;
export const HOOK = Object.fromEntries(CAST.map(([id, , hook]) => [id, hook])) as Record<string, string>;

/** Short enough to sit on a small portrait. */
const SHORT: Record<string, string> = {
  joker: 'Joker', azula: 'Azula', zuko: 'Zuko', palpatine: 'Palpatine', voldemort: 'Voldemort', dooku: 'Dooku',
  grievous: 'Grievous', dumbledore: 'Dumbledore', obiwan: 'Obi-Wan', snape: 'Snape', maul: 'Maul', mace: 'Mace',
  ayanokoji: 'Ayanokoji', xavier: 'Charles', kushida: 'Kushida', ichinose: 'Ichinose', horikita: 'Horikita', fisk: 'Fisk',
};
export const shortName = (id: string, face: string) => SHORT[id] ?? face.split(' ')[0];
