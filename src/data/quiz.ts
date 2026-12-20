/**
 * The quiz: you stand where a character stood and choose. One option is what they actually did
 * (scored from their moment in characters.ts); the other two are hand-written roads not taken.
 */

export interface QuizOption {
  text: string;
  /** 0 clean hands .. 100 blood on them. */
  means: number;
  /** 0 only yourself .. 100 entirely others. */
  ends: number;
  /** What it would cost you: 0 nothing .. 100 everything. */
  cost: number;
}

export interface Scenario {
  /** Character id in characters.ts. */
  id: string;
  /** Title of the canon moment in that character's list (its scores and still are pulled from there). */
  moment: string;
  /** The setup, told to you in the second person. */
  you: string;
  /** What the character actually did, phrased as an option. */
  canon: string;
  /** Cost of the canon choice is taken from the moment; these are the roads not taken. */
  alts: [QuizOption, QuizOption];
}

export const SCENARIOS: Scenario[] = [
  {
    id: 'anakin', moment: 'The Tusken camp',
    you: 'After a month of nightmares you ride across the Dune Sea and find your mother in a Tusken camp, bound to a frame and beaten for weeks. She whispers your name and dies in your arms. The Tuskens sleep in the huts all around you.',
    canon: 'Kill every one of them. The men, the women and the children.',
    alts: [
      { text: 'Carry her body out and leave before anyone wakes.', means: 10, ends: 30, cost: 40 },
      { text: 'Kill the warriors who took her, and spare the rest.', means: 70, ends: 35, cost: 50 },
    ],
  },
  {
    id: 'zuko', moment: 'The crypt',
    you: 'In the crystal catacombs under Ba Sing Se, your sister offers you everything you have chased for three years: your honor, your father\'s love, your way home. Your uncle, who has stood by you through all of it, begs you to choose your own path.',
    canon: 'Side with Azula and take back your place as prince.',
    alts: [
      { text: 'Stand with your uncle and the Avatar against Azula.', means: 10, ends: 75, cost: 85 },
      { text: 'Walk away from all of them and let the others fight it out.', means: 25, ends: 30, cost: 60 },
    ],
  },
  {
    id: 'bruce', moment: 'The Joker, again',
    you: 'The Joker lies beaten at your feet, still laughing. You have locked him in Arkham more times than you can count. Every time he got out, people died. Nobody is watching.',
    canon: 'Cuff him and send him back to Arkham.',
    alts: [
      { text: 'End it here. He never hurts anyone again.', means: 90, ends: 75, cost: 70 },
      { text: 'Hang up the cowl. Gotham can deal with its own monsters.', means: 15, ends: 15, cost: 30 },
    ],
  },
  {
    id: 'matt', moment: 'Fisk',
    you: 'Wilson Fisk, the man who bought your city and had your friends\' friends killed, lies broken on the street in front of you. He has money, lawyers and judges. He may well walk free. Your fists are already bloody.',
    canon: 'Leave him alive for the police.',
    alts: [
      { text: 'Finish it. Hell\'s Kitchen cannot survive him twice.', means: 95, ends: 80, cost: 70 },
      { text: 'Make sure he never walks again, then leave him for the police.', means: 75, ends: 65, cost: 40 },
    ],
  },
  {
    id: 'lelouch', moment: 'Zero Requiem',
    you: 'You made yourself emperor and the most hated tyrant in history, on purpose. Every army and every nation now hates one man: you. Your best friend waits in the crowd, wearing Zero\'s mask.',
    canon: 'Let him run you through in public, so the world\'s hatred dies with you.',
    alts: [
      { text: 'Keep the throne and enforce peace with Geass, forever.', means: 85, ends: 45, cost: 10 },
      { text: 'Abdicate, hand power to the nations, and vanish with your sister.', means: 30, ends: 60, cost: 40 },
    ],
  },
  {
    id: 'peter', moment: 'The black suit',
    you: 'A strange black suit has been clinging to you for days. You are stronger and faster than ever, and for once you are winning. You just hit a thug much harder than you needed to, and you liked it.',
    canon: 'Keep the suit. You are finally winning.',
    alts: [
      { text: 'Tear it off, even if it means fighting weaker.', means: 10, ends: 85, cost: 60 },
      { text: 'Keep it, and settle some scores while you are at it.', means: 85, ends: 10, cost: 20 },
    ],
  },
  {
    id: 'snape', moment: 'The tower',
    you: 'The top of the Astronomy Tower. Dumbledore, already dying of a curse, made you swear to kill him when the time came, to spare Draco\'s soul and keep your cover. Now he looks at you and says your name. The Death Eaters are watching.',
    canon: 'Raise your wand and kill him.',
    alts: [
      { text: 'Refuse. Blow your cover and get Draco out.', means: 30, ends: 70, cost: 90 },
      { text: 'Stand back and let one of the Death Eaters do it.', means: 60, ends: 20, cost: 20 },
    ],
  },
  {
    id: 'ayanokoji', moment: 'Kei',
    you: 'Karuizawa rules your class, but you have learned she hides a past of savage bullying. If her old tormentors drag it back up, she will shatter, and whoever saves her will own her.',
    canon: 'Let it happen, then save her and make her your loyal tool.',
    alts: [
      { text: 'Quietly warn her and help her, no strings attached.', means: 10, ends: 80, cost: 20 },
      { text: 'Stay out of it. She is not your problem.', means: 20, ends: 10, cost: 0 },
    ],
  },
  {
    id: 'obiwan', moment: 'Mustafar',
    you: 'Your brother has slaughtered the younglings and choked his own wife. You have beaten him: maimed, burning on the black sand beside a river of lava, screaming that he hates you.',
    canon: 'Leave him there and walk away.',
    alts: [
      { text: 'End his suffering with your saber.', means: 75, ends: 70, cost: 100 },
      { text: 'Drag him out and bring him back for trial, whatever it costs.', means: 15, ends: 80, cost: 90 },
    ],
  },
  {
    id: 'aang', moment: 'Ozai',
    you: 'The comet is burning out. The Fire Lord is pinned beneath you, helpless. Your friends, your teachers, even your past lives have told you the same thing: kill him, or the war never ends.',
    canon: 'Find another way: take his bending and spare his life.',
    alts: [
      { text: 'Do what your past lives said. End him.', means: 80, ends: 85, cost: 70 },
      { text: 'Let him go and run. You never asked to be the Avatar.', means: 10, ends: 10, cost: 30 },
    ],
  },
  {
    id: 'kallen', moment: 'You must live',
    you: 'The Black Knights have turned their guns on Zero after learning about his Geass. You are the only one still beside him. You ask him what you are to him. All he says is that you must live.',
    canon: 'Lower your guard and walk away from him.',
    alts: [
      { text: 'Stay, and stand between him and the guns.', means: 50, ends: 70, cost: 90 },
      { text: 'Turn your own gun on him. He lied to all of you.', means: 75, ends: 50, cost: 50 },
    ],
  },
  {
    id: 'gwen', moment: 'The graveside',
    you: 'At Norman Osborn\'s funeral, Harry tells you that you are the only thing keeping him off the Globulin Green. He got your breakup messages. Peter, the boy you just admitted you love, stands a few feet away.',
    canon: 'Tell Harry the messages were nothing and take his hand.',
    alts: [
      { text: 'Tell Harry the truth and go to Peter.', means: 5, ends: 30, cost: 40 },
      { text: 'Stay by Harry\'s side as a friend, and tell him honestly it is over.', means: 5, ends: 75, cost: 50 },
    ],
  },
];
