import type { Scenario } from '../quiz';

export const stakes: Scenario[] = [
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
    id: 'snape', moment: 'The tower',
    you: 'Dumbledore is already dying of a curse. He made you promise to kill him when the time came, to spare Draco and keep your cover. Now he says your name. The Death Eaters are watching.',
    canon: { text: 'Keep the promise and kill him.', cost: 'He gets the death he asked for. Everyone who trusted you calls you a murderer.' },
    alts: [
      { text: 'Refuse, and get Draco out.', cost: 'You save Draco from this fight. You lose your cover and risk your life.', ratings: [1,3,1,4,0, 4,2,4,4,0] },
      { text: 'Stand back and let the others do it.', cost: 'Your hands stay clean. The dying man you made a promise to gets no mercy.', ratings: [3,0,3,1,0, 4,1,4,0,2] },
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
    id: 'voldemort', moment: "The spare",
    you: "Your whole plan needs one boy. Two of them turn up. The second has nothing to do with it, and nobody would ever find out what happened to him.",
    canon: { text: "Have the other boy killed.", cost: "There are no witnesses. His father finds out in front of a crowd." },
    alts: [
      { text: "Send him home unharmed.", cost: "He tells everybody what he saw. Your secret is out.", ratings: [0,2,0,3,0, 4,0,4,3,0] },
      { text: "Wipe his memory and send him home.", cost: "Your secret is safe. He never knows what you took.", ratings: [1,0,2,2,0, 4,0,4,0,3] },
    ],
  },
  {
    id: 'wolverine', moment: "Leaving Stryker", art: [3, 4],
    you: "The dam is about to burst. The man in front of you is the only one who knows who you used to be. Behind you, a group of children need a way out.",
    canon: { text: "Leave him, and get the children out.", cost: "They live. Your past goes under the water with him." },
    alts: [
      { text: "Make him talk first. They can wait a minute.", cost: "You get some answers. They were counting on that minute.", ratings: [3,0,4,0,0, 4,1,4,0,2] },
      { text: "Get them out, then go back and kill him.", cost: "The children live, and he never hurts another one. You chose to go back.", ratings: [4,3,1,3,2, 4,1,4,2,4] },
    ],
  },
  {
    id: 'xavier', moment: "The barriers", art: [2, 4],
    you: "One of your students is so powerful that she could kill everyone in the school without meaning to. She is young. She does not know.",
    canon: { text: "Lock part of her power away and never tell her.", cost: "Everybody is safe for now. One day she will find out what you did." },
    alts: [
      { text: "Tell her the truth, and train her anyway.", cost: "She gets a say. If you are wrong, people could die.", ratings: [1,3,0,4,0, 4,2,4,3,0] },
      { text: "Send her away from the others.", cost: "Your school is safe. She is alone with it.", ratings: [2,1,2,2,0, 4,2,4,0,1] },
    ],
  },
  {
    id: 'mystique', moment: "The assassination", art: [1, 2],
    you: "A scientist has been experimenting on people like you. Next he will sell the weapons that hunt the rest of you down. You have one clear shot.",
    canon: { text: "Kill him.", cost: "He cannot build them now. To everyone else, he looks like a victim." },
    alts: [
      { text: "Steal his files and show the world.", cost: "It is slower, and you could get caught. People see what he did.", ratings: [1,3,0,4,0, 4,2,4,3,1] },
      { text: "Walk away. It is not your job to stop him.", cost: "You are safe and gone. The weapons get built.", ratings: [2,0,2,1,0, 4,2,4,0,0] },
    ],
  },
  {
    id: 'dumbledore', moment: "The plan",
    you: "There is a piece of the enemy inside a boy you care about. The war cannot end until that piece dies, and it looks as if he has to die with it. He does not know.",
    canon: { text: "Keep it from him until he has to die.", cost: "He gets a childhood. He finds out at the very end that you always knew." },
    alts: [
      { text: "Tell him now, and let him choose.", cost: "He carries it for years. It is his choice, and he might say no.", ratings: [1,3,0,4,0, 4,2,4,2,0] },
      { text: "Hide him, and let the war go on.", cost: "He lives. Other people’s children do not.", ratings: [3,1,2,3,0, 4,2,4,1,1] },
    ],
  },
  {
    id: 'yoda', moment: "Armies of the Republic", art: [1, 2],
    you: "Your people are being slaughtered in an arena. There is an army ready to save them, grown in secret, from soldiers who were never asked. You do not know who ordered it.",
    canon: { text: "Take the army, and lead it.", cost: "You save who is left. You are a general now, in somebody else’s war." },
    alts: [
      { text: "Go in with only the people who volunteer.", cost: "Nobody is forced to die for you. You may not have enough.", ratings: [1,2,0,4,0, 4,3,3,4,0] },
      { text: "Offer their leader safe passage for your people.", cost: "The killing stops today. He gets away to start again.", ratings: [1,3,0,3,0, 4,3,3,2,0] },
    ],
  },
  {
    id: 'harvey', moment: "I am Batman",
    you: "A killer says he will murder people every day until Batman takes off his mask. Batman is about to give himself up, and you think that would end the city.",
    canon: { text: "Say you are Batman, and be the bait.", cost: "The killer comes for you now. You have no mask and no training." },
    alts: [
      { text: "Let him give himself up.", cost: "It might stop today’s murders. The city loses the one person fighting back.", ratings: [2,1,1,2,0, 4,2,4,0,0] },
      { text: "Torture one of the killer’s men until he talks.", cost: "You might save lives. You did it to a man who was tied up.", ratings: [4,2,1,3,1, 4,2,4,1,4] },
    ],
  },
  {
    id: 'dooku', moment: "Abandoning Ventress",
    you: "Your master wants proof of your loyalty: destroy the apprentice you trained. She is under fire, and she is calling you for help.",
    canon: { text: "Order your ships to fire on her.", cost: "Your master is pleased. She heard you give the order." },
    alts: [
      { text: "Warn her, and tell him she is dead.", cost: "She lives. If he finds out, you will not.", ratings: [0,3,1,4,0, 4,0,4,4,0] },
      { text: "Do nothing, and see who wins.", cost: "You never gave the order. She knows you were listening.", ratings: [3,0,3,0,0, 4,0,4,0,2] },
    ],
  },
  {
    id: 'grievous', moment: "No witnesses",
    you: "You have wiped out a fleet with a secret weapon. The survivors are drifting in escape pods. If they get home, it will not be a secret any more.",
    canon: { text: "Hunt down the pods.", cost: "The weapon stays secret. They could not even shoot back." },
    alts: [
      { text: "Take them prisoner.", cost: "It stays secret, and they stay alive in a cell.", ratings: [2,1,2,2,0, 4,0,4,0,2] },
      { text: "Let them be rescued.", cost: "They go home and tell. Your side loses its best weapon.", ratings: [0,3,0,4,0, 4,0,4,3,0] },
    ],
  },
  {
    id: 'palpatine', moment: "The Empire",
    you: "The war is over, and nearly everybody who could have stopped you is dead. The senate will cheer for whatever you say next.",
    canon: { text: "Make yourself emperor.", cost: "They clap. It is the last thing they get to decide." },
    alts: [
      { text: "Give back every power you were lent.", cost: "You are an ordinary politician again. People get to vote you out.", ratings: [0,4,0,4,0, 4,0,4,3,0] },
      { text: "Keep the powers for now, to hold the peace.", cost: "It is quiet. You are the only one who decides when “for now” ends.", ratings: [3,2,2,3,0, 4,0,4,0,3] },
    ],
  },
  {
    id: 'ahsoka', moment: "Freeing Maul",
    you: "Soldiers you fought beside have been forced to turn on you. You are trapped on their ship. In one cell is a killer they would have to stop and deal with.",
    canon: { text: "Let him out, and slip past in the chaos.", cost: "It works. He kills soldiers who had no choice about hunting you." },
    alts: [
      { text: "Leave him locked up, and sneak past alone.", cost: "Nobody dies because of you. You may not make it.", ratings: [0,2,1,4,0, 4,3,4,4,0] },
      { text: "Seal them in and empty out the air.", cost: "You are safe at once. Some of them were your friends.", ratings: [4,0,4,0,0, 4,2,4,0,4] },
    ],
  },
  {
    id: 'selina', moment: "The trap", art: [2, 2],
    you: "Dangerous men want you dead. They will leave you alone if you bring them the masked man who is after their leader. He trusts you, and he has just asked you to take him there.",
    canon: { text: "Lead him into the trap.", cost: "You are safe for now. You have to stand there and watch." },
    alts: [
      { text: "Tell him it is a trap.", cost: "He knows what is waiting. They will come for you next.", ratings: [0,3,0,3,0, 4,0,4,3,0] },
      { text: "Take your chances and leave the city tonight.", cost: "You may not get far. He goes looking for them without you.", ratings: [0,0,3,1,0, 4,0,4,1,0] },
    ],
  },
];
