import type { Scenario } from '../quiz';

export const personal: Scenario[] = [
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
    id: 'peter', moment: 'The black suit',
    you: 'A black suit has made you stronger and meaner. You have just learned that Flint Marko shot your Uncle Ben. Now you have him cornered in the subway tunnels, and he is losing.',
    canon: { text: 'Wash him into the sewers and let him die.', cost: 'You tried to kill a beaten man. It does not bring your uncle back.' },
    alts: [
      { text: 'Restrain him and hand him to the police.', cost: 'He faces a court. You give up the revenge you came for.', ratings: [1,2,1,3,0, 3,2,4,0,0] },
      { text: 'Tear off the suit before you hurt him, even if he escapes.', cost: 'You give up the suit’s power. The man who shot your uncle is free tonight.', ratings: [1,1,1,3,0, 3,1,3,2,0] },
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
    id: 'kallen', moment: 'You must live',
    you: "The Black Knights have learned about Zero's Geass and turned their guns on him. You ask him what you are to him. All he says is that you must live.",
    canon: { text: 'Walk away and leave him to them.', cost: 'You survive. The person you followed faces the guns alone.' },
    alts: [
      { text: 'Stay between him and the guns.', cost: 'You may die for someone who still will not tell you the truth.', ratings: [0,3,1,4,0, 4,0,4,4,0] },
      { text: 'Aim your gun at him to force an explanation.', cost: 'You threaten someone who trusted you. The others could fire before he answers.', ratings: [2,0,2,1,0, 4,0,4,0,3] },
    ],
  },
  {
    id: 'harry', moment: "Sparing Pettigrew",
    you: "The man who sold your parents to their killer is on his knees. Two of your father’s friends have their wands on him. They will do it unless you speak.",
    canon: { text: "Stop them, and hand him over alive.", cost: "He will face justice, if he does not get away first." },
    alts: [
      { text: "Say nothing, and let them do it.", cost: "He is dead. Your father’s friends are murderers.", ratings: [4,1,2,1,2, 4,0,3,0,4] },
      { text: "Do it yourself, so he can never betray anyone again.", cost: "He cannot hurt anyone else. You killed a man who was begging.", ratings: [4,2,2,3,1, 4,0,3,2,4] },
    ],
  },
  {
    id: 'shirley', moment: "Refusing Mao",
    you: "The boy you love caused the landslide that killed your father. You have a gun on him. A stranger at your side keeps telling you that he deserves it.",
    canon: { text: "Lower the gun.", cost: "He lives. You still have to live with what he did." },
    alts: [
      { text: "Shoot him for your father.", cost: "You have your revenge. You have lost both of them now.", ratings: [4,0,3,0,3, 3,0,4,2,4] },
      { text: "Shoot him, so nobody else gets buried.", cost: "His war might end here. You killed someone you love to end it.", ratings: [4,2,1,3,1, 3,0,4,2,4] },
    ],
  },
  {
    id: 'luke', moment: "Rage",
    you: "Your father serves a tyrant. He has just found out that you have a sister, and says that if you will not join him, perhaps she will.",
    canon: { text: "Go at him with everything you have.", cost: "You beat him down. You are starting to look like him." },
    alts: [
      { text: "Put the sword down. Tell him you will not fight.", cost: "You could die here. He has to decide what he is without your help.", ratings: [0,2,0,4,0, 4,1,4,4,0] },
      { text: "Offer to join him if he leaves her alone.", cost: "She is safe for now. A tyrant has one more servant.", ratings: [2,2,1,4,0, 4,1,4,4,0] },
    ],
  },
  {
    id: 'iroh', moment: "Zuko",
    you: "Your nephew picked a crown over you, and you went to prison for it. Now he is kneeling in your tent, trying to get the word sorry out.",
    canon: { text: "Hug him before he can finish.", cost: "He never has to earn it. He never forgets it either." },
    alts: [
      { text: "Tell him he has to earn it back.", cost: "It is fair. He leaves the tent feeling smaller than when he came in.", ratings: [1,1,2,2,0, 4,0,4,0,0] },
      { text: "Send him away. You needed him back then.", cost: "Now he knows how it felt. He goes back out alone.", ratings: [2,0,3,0,2, 4,0,4,0,0] },
    ],
  },
  {
    id: 'suzaku', moment: "The trade",
    you: "The masked man you have hunted killed the princess you swore to protect. You finally tear the mask off. It is your best friend.",
    canon: { text: "Trade him to the emperor for a promotion.", cost: "He pays for it. You move up because of what happened to her." },
    alts: [
      { text: "Shoot him where he stands.", cost: "It is over in a second. You never hear why.", ratings: [4,1,3,0,4, 4,0,4,1,4] },
      { text: "Bring him to trial, and ask for nothing.", cost: "It costs you a friend. You get nothing out of it.", ratings: [2,2,1,3,0, 4,0,4,2,0] },
    ],
  },
  {
    id: 'lex', moment: "Bugging his father", art: [1, 3],
    you: "You find hidden cameras all over your house. You are sure that your own father put them there.",
    canon: { text: "Bug his offices right back.", cost: "Now you are both doing it. The people you hired turn out to be thieves." },
    alts: [
      { text: "Pull them out and face him about it.", cost: "He will probably lie. You did not become him.", ratings: [0,1,1,2,0, 4,0,2,1,0] },
      { text: "Feed him lies on camera until his business breaks.", cost: "It works. Hundreds of people lose their jobs over a family fight.", ratings: [3,0,3,0,3, 4,0,2,0,3] },
    ],
  },
  {
    id: 'eddie', moment: "The blame",
    you: "Your job and your good name are falling apart, and it all began around the time Spider-Man showed up. Peter, your oldest friend, makes money selling photos of him.",
    canon: { text: "Blame Spider-Man. Then blame Peter.", cost: "It is easier with somebody to be angry at. You lose your oldest friend." },
    alts: [
      { text: "Tell Peter you are in trouble and need help.", cost: "It hurts to say. You are not on your own any more.", ratings: [0,1,1,2,0, 4,0,3,1,0] },
      { text: "Find a way to ruin Peter too.", cost: "Now he knows how it feels. You are still out of a job.", ratings: [3,0,2,0,4, 4,0,3,0,3] },
    ],
  },
  {
    id: 'magneto', moment: "The coin",
    you: "The man who murdered your mother stands frozen in front of you. He wants to start a war. A friend is holding him still, and begging you not to do this.",
    canon: { text: "Kill him slowly, the way he deserves.", cost: "He feels all of it. So does your friend." },
    alts: [
      { text: "Kill him quickly, so there is no war.", cost: "No more people die because of him. You still killed a helpless man.", ratings: [4,3,2,4,0, 4,0,4,1,4] },
      { text: "Let your friend hand him over alive.", cost: "Your mother’s killer gets a cell and a lawyer.", ratings: [0,3,0,4,0, 4,0,4,3,0] },
    ],
  },
  {
    id: 'frank', moment: "The carousel",
    you: "Your closest friend helped to hide the truth about who murdered your wife and children. You have beaten him, and he cannot get up.",
    canon: { text: "Ruin his face, and let him live with it.", cost: "He will see you in every mirror. You wanted that." },
    alts: [
      { text: "Kill him, and be done with it.", cost: "It is over. Nobody asked a court.", ratings: [4,1,3,1,2, 4,0,4,0,4] },
      { text: "Leave him for the police.", cost: "He may talk his way out. You did not have to do any more.", ratings: [0,3,0,3,0, 4,0,4,2,0] },
    ],
  },
  {
    id: 'maul', moment: "Satine",
    you: "The Jedi who cut you in half has come to rescue a woman he cares about. You have them both. He says this life was forced on you, and that he is sorry for you.",
    canon: { text: "Kill her in front of him.", cost: "He finally hurts the way you do. She had nothing to do with it." },
    alts: [
      { text: "Let her go, and fight him alone.", cost: "She is safe. You might lose again.", ratings: [3,1,3,1,1, 4,0,4,2,1] },
      { text: "Let them both go.", cost: "It is the first thing you have done that nobody trained you for.", ratings: [0,3,0,3,0, 4,0,4,3,0] },
    ],
  },
  {
    id: 'azula', moment: "Mai and Ty Lee",
    you: "Your two closest friends have just turned on you to save your brother. Your guards have hold of them, and are waiting for your order.",
    canon: { text: "Lock them both up.", cost: "Nobody else will dare. You do not have any friends now." },
    alts: [
      { text: "Let them go, and ask yourself why they did it.", cost: "Your guards saw you back down. You might learn something.", ratings: [0,1,1,3,0, 4,0,4,2,0] },
      { text: "Have them killed.", cost: "Everyone is terrified of you. It does not make you feel better.", ratings: [4,0,3,0,4, 4,0,4,0,4] },
    ],
  },
  {
    id: 'fisk', moment: "The car door",
    you: "You are at dinner with the only person who makes you feel calm. A business partner bursts in drunk and embarrasses you in front of her.",
    canon: { text: "Kill him for it, once she is home.", cost: "He will never embarrass you again. You have started a war." },
    alts: [
      { text: "Show him out, and finish dinner.", cost: "You are red in the face for an hour. That is all it costs.", ratings: [0,0,1,1,0, 4,0,4,1,0] },
      { text: "Cut him out of the business.", cost: "He loses a lot of money. Nobody dies over a dinner.", ratings: [1,0,3,0,1, 4,0,4,0,0] },
    ],
  },
  {
    id: 'alfred', moment: "Rachel’s letter",
    you: "The boy you raised has just lost the woman he loves. He thinks she was going to wait for him. You are holding her last letter, and it says she had chosen someone else.",
    canon: { text: "Burn it, and say nothing.", cost: "He keeps his happy memory. It is not true, and only you know." },
    alts: [
      { text: "Give it to him tonight.", cost: "It breaks him all over again. At least it is the truth.", ratings: [2,2,0,3,0, 4,1,4,1,0] },
      { text: "Give it to him, so he will finally quit.", cost: "He might stop risking his life. You used her last words to push him.", ratings: [2,1,2,2,0, 4,0,4,0,2] },
    ],
  },
  {
    id: 'elektra', moment: "The boy assassin",
    you: "An assassin breaks in to kill you and the man you love. Under the mask he is only a boy, and he is not going to stop.",
    canon: { text: "Kill him.", cost: "He will never come after you again. The man you love saw your face." },
    alts: [
      { text: "Knock him out and tie him up.", cost: "He lives. The people who sent him know where you are.", ratings: [1,3,1,3,0, 4,3,4,2,1] },
      { text: "Let him run.", cost: "You did not hurt a child. He may be back with others.", ratings: [0,2,0,3,0, 4,2,3,2,0] },
    ],
  },
];
