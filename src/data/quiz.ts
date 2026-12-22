import type { Ratings } from '../modelV3';

/**
 * The test: you stand where a character stood and choose. One option is what they actually did.
 * Its v3 ratings come from their own decision, matched by title. The other two are roads not taken,
 * rated on the same scale (see SCORING.md) as the likely result of that choice.
 * State a consequential motive in the option itself. A violent method is already
 * scored as harm. Only score malice when suffering is part of the stated aim.
 * Compare alternatives at the same instant, including any impaired agency.
 */

export interface QuizOption {
  text: string;
  /** What it costs, or who pays for it. Shown after choosing. */
  cost: string;
  /** Harm, benefit, self-interest, benevolence, malice, agency, necessity, awareness, sacrifice, rights. */
  ratings: Ratings;
}

export interface Scenario {
  /** Character id. */
  id: string;
  /** Title of the character's decision, which supplies the picture, the question and the canon ratings. */
  moment: string;
  /** Stills to use before and after choosing, when the decision's own picture is wrong or gives it away. */
  art?: [before: number, after: number];
  /** The setup, told to you. */
  you: string;
  /** What the character actually did, phrased as an option. */
  canon: Omit<QuizOption, 'ratings'>;
  alts: [QuizOption, QuizOption];
}

export const SCENARIOS: Scenario[] = [
  {
    id: 'anakin', moment: 'The Tusken camp',
    you: 'After weeks of nightmares you find your mother in a Tusken camp, tied up and beaten. She says your name and dies in your arms. The camp is asleep around you.',
    canon: { text: 'Kill everyone in the camp.', cost: 'Everyone in the camp pays for what some of them did, children included.' },
    alts: [
      { text: 'Carry her out before anyone wakes.', cost: 'Nobody else dies tonight. The people who did this walk free.', ratings: [0,0,2,1,0, 4,0,4,0,0] },
      { text: 'Kill her captors to make them suffer for what they did.', cost: 'You spare the rest of the camp. You kill her captors without a trial.', ratings: [4,0,4,0,3, 4,0,4,0,4] },
    ],
  },
  {
    id: 'zuko', moment: 'The crypt',
    you: 'Your sister offers you everything you have chased for three years: your honor, your father, your way home. Your uncle, who never left you, begs you to choose your own path.',
    canon: { text: 'Join your sister and go home a prince.', cost: 'You get your home back. Your uncle pays for it in a prison cell.' },
    alts: [
      { text: 'Stand with your uncle against her.', cost: 'You give up the throne, your father and perhaps your last way home.', ratings: [1,3,1,4,0, 4,2,4,3,0] },
      { text: 'Refuse them both and leave.', cost: 'You betray nobody. Your uncle has to fight without you.', ratings: [1,0,3,1,0, 4,0,3,2,0] },
    ],
  },
  {
    id: 'bruce', moment: 'The Joker, again',
    you: 'The Joker lies beaten at your feet, still laughing. You have locked him up more times than you can count. Every time he gets out, people die. Nobody is watching.',
    canon: { text: 'Send him back to Arkham.', cost: 'You keep your rule. If he gets out again, someone else pays for it.' },
    alts: [
      { text: 'Kill him so he can never hurt anyone again.', cost: 'You prevent another escape by killing a helpless prisoner. You break your rule.', ratings: [4,3,1,4,0, 4,1,4,2,4] },
      { text: 'Leave him there and hang up the cowl for good.', cost: 'You get your life back. A dangerous man is still free.', ratings: [2,0,4,0,0, 4,0,3,1,0] },
    ],
  },
  {
    id: 'matt', moment: 'Fisk',
    you: 'Wilson Fisk bought your city and had people killed to keep it. Now he lies beaten in the street in front of you. He has money, lawyers and judges, and he may walk free.',
    canon: { text: 'Leave him for the police.', cost: 'You trust a system he has bought before. If it fails, the city pays.' },
    alts: [
      { text: 'Kill Fisk to stop him ordering more murders.', cost: 'You end his command by killing a beaten man. You break your vow against killing.', ratings: [4,3,1,4,0, 4,1,4,2,4] },
      { text: 'Break his spine so he suffers like his victims.', cost: 'You permanently injure a beaten man. He can still give orders.', ratings: [4,0,2,0,3, 4,0,4,0,4] },
    ],
  },
  {
    id: 'lelouch', moment: 'Zero Requiem', art: [2, 10],
    you: "You made yourself emperor, and the most hated man alive, on purpose. Every nation now hates one person instead of each other. Your best friend waits in the crowd in Zero's mask.",
    canon: { text: 'Let him kill you in front of the world.', cost: 'The hatred dies with you. Your sister has to watch it happen.' },
    alts: [
      { text: 'Keep the throne and impose peace by force.', cost: 'The fighting stops for now. Nobody gets a say in how you rule.', ratings: [3,2,2,3,0, 4,0,4,1,4] },
      { text: 'Give up power and vanish with your sister.', cost: 'You both live. The hatred you gathered has nowhere to go.', ratings: [1,1,3,2,0, 4,0,3,1,0] },
    ],
  },
  {
    id: 'peter', moment: 'The black suit',
    you: 'A black suit has made you stronger and meaner. You have just learned that Flint Marko shot your Uncle Ben. Now you have him cornered in the subway tunnels, and he is losing.',
    canon: { text: 'Wash him into the sewers and let him die.', cost: 'You tried to kill a beaten man. It does not bring your uncle back.' },
    alts: [
      { text: 'Restrain him and hand him to the police.', cost: 'He faces a court. You give up the revenge you came for.', ratings: [1,2,1,3,0, 3,2,4,0,0] },
      { text: 'Tear off the suit before you hurt him, even if he escapes.', cost: 'You give up the suit’s power. The man who shot your uncle is free tonight.', ratings: [1,1,1,3,0, 3,1,3,2,0] },
    ],
  },
  {
    id: 'snape', moment: 'The tower',
    you: 'Dumbledore is already dying of a curse. He made you promise to kill him when the time came, to spare Draco and keep your cover. Now he says your name. The Death Eaters are watching.',
    canon: { text: 'Keep the promise and kill him.', cost: 'He gets the death he asked for. Everyone who trusted you calls you a murderer.' },
    alts: [
      { text: 'Refuse, and get Draco out.', cost: 'You save Draco from this fight. You lose your cover and risk your life.', ratings: [1,3,1,4,0, 4,2,4,4,0] },
      { text: 'Stand back and let the others do it.', cost: 'Your hands stay clean. The dying man you made a promise to gets no mercy.', ratings: [3,0,3,1,0, 4,1,4,0,2] },
    ],
  },
  {
    id: 'ayanokoji', moment: 'Kei',
    you: 'Karuizawa rules your class, but you have learned she was once bullied without mercy. If it starts again she will break, and she will cling to whoever saves her. You could use someone like that.',
    canon: { text: 'Arrange for it to happen, then save her.', cost: 'You gain a loyal ally. She pays for it by living through it again.' },
    alts: [
      { text: 'Offer her help privately, with no strings attached.', cost: 'She has someone to turn to. You give up a chance to gain an ally.', ratings: [0,2,0,3,0, 4,0,3,0,0] },
      { text: 'Leave her alone and keep her past private.', cost: 'Her secret stays safe. She has no idea you could help.', ratings: [0,0,1,1,0, 4,0,3,0,0] },
    ],
  },
  {
    id: 'obiwan', moment: 'Mustafar',
    you: 'Your brother has slaughtered the Jedi and choked his own wife. You have beaten him. He lies burning beside a river of lava, screaming that he hates you.',
    canon: { text: 'Leave him there and walk away.', cost: 'You cannot bring yourself to kill him. He is left to burn alive.' },
    alts: [
      { text: 'End his suffering.', cost: 'It is over quickly. You killed your brother without knowing whether he wanted to live.', ratings: [4,1,0,4,0, 4,2,4,2,3] },
      { text: 'Pull him from the fire and take him into custody.', cost: 'You risk the flames to save his life. You still have to keep him contained.', ratings: [0,4,1,4,0, 4,1,4,3,0] },
    ],
  },
  {
    id: 'aang', moment: 'Ozai', art: [4, 5],
    you: 'The Fire Lord lies helpless beneath you. Your friends, and even your past lives, have told you the same thing: kill him, or the war never ends.',
    canon: { text: 'Take away his bending and let him live.', cost: 'Nobody dies. You bet the whole world on something you had never tried.' },
    alts: [
      { text: 'Kill him and end the war.', cost: 'The war is over. You broke the first thing your people taught you.', ratings: [4,4,1,4,0, 4,3,4,3,3] },
      { text: 'Let him go. You never wanted this.', cost: 'You are free of it. The people he reaches next are not.', ratings: [3,0,4,0,0, 4,0,4,0,0] },
    ],
  },
  {
    id: 'kallen', moment: 'You must live',
    you: "The Black Knights have learned about Zero's Geass and turned their guns on him. You ask him what you are to him. All he says is that you must live.",
    canon: { text: 'Walk away and leave him to them.', cost: 'You survive. The person you followed faces the guns alone.' },
    alts: [
      { text: 'Stay between him and the guns.', cost: 'You may die for someone who still will not tell you the truth.', ratings: [0,3,1,4,0, 4,0,4,4,0] },
      { text: 'Aim your gun at him to force an explanation.', cost: 'You threaten someone who trusted you. The others could fire before he answers.', ratings: [2,0,2,1,0, 4,0,4,0,3] },
    ],
  },
  {
    id: 'gwen', moment: 'The graveside', art: [5, 5],
    you: "At his father’s funeral, Harry says you are the only thing keeping him off the drug. He got your messages. You planned to end things with him. Peter, the person you love, is nearby.",
    canon: { text: "Say it was nothing and take Harry's hand.", cost: 'Harry has someone to lean on. You and Peter pay for a lie.' },
    alts: [
      { text: 'Tell Harry the truth and go to Peter.', cost: "You are honest at last. Harry hears it at his father's funeral.", ratings: [1,0,3,1,0, 4,0,3,0,0] },
      { text: 'End it now, but stay as his friend.', cost: 'He keeps a friend. He loses you on the worst day of his life.', ratings: [1,2,1,3,0, 4,0,4,1,0] },
    ],
  },
];
