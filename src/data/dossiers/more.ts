import type { Answer, Question } from '../dossiers';

/** Extra answers for the pages that compare people. Profiles stay short, so these are not shown there. */
export const more: Record<Question, [id: string, answer: Answer, why: string, scene: string][]> = {
  die: [
    ['snape', 'Yes', 'One slip as a spy and Voldemort kills him. He does it anyway.', 'Lily'],
    ['maul', 'No', 'Vader is winning, so he shoves his ally at him.', 'Betraying Daki'],
    ['dooku', 'No', 'His apprentice begs for help. He fires on her instead.', 'Abandoning Ventress'],
    ['voldemort', 'No', 'He would rather kill a loyal man than risk losing.', 'The Elder Wand'],
    ['magneto', 'No', 'His machine nearly kills him, so he puts a girl in it.', 'Rogue’s place'],
  ],
  kill: [
    ['aang', 'No', 'Even his past lives tell him to. He finds another way.', 'Ozai'],
    ['matt', 'No', 'Fisk is beaten and helpless. Matt leaves him for the police.', 'Fisk'],
    ['katara', 'No', 'The ice is moving at her mother’s killer. She stops it.', 'Facing Yon Rha'],
    ['shirley', 'No', 'She has the gun and the reason. She puts it down.', 'Refusing Mao'],
    ['harry', 'No', 'He will not let anyone kill Pettigrew for him.', 'Sparing Pettigrew'],
    ['xavier', 'No', 'He holds Shaw still, and begs Erik not to do it.', 'Holding Shaw'],
    ['grievous', 'Yes', 'Survivors in escape pods are targets to him.', 'No witnesses'],
  ],
  spare: [
    ['wolverine', 'Yes', 'Yashida is on the other side. Logan covers him from the bomb.', 'The well'],
    ['draco', 'Yes', 'Dumbledore is helpless. Draco’s wand starts to drop.', 'A lowering wand'],
    ['lelouch', 'No', 'He gets his answers from Clovis, then shoots him.', 'Clovis'],
    ['mystique', 'No', 'Trask is in front of her. She fires.', 'The assassination'],
    ['voldemort', 'No', 'Lily begs. He does not stop.', 'Godric’s Hollow'],
  ],
  betray: [
    ['joker', 'Yes', 'Harley catches Batman for him. He throws her out of a window.', 'Mad Love'],
    ['iroh', 'No', 'Zuko betrayed him. Iroh was never even angry.', 'Zuko'],
    ['lelouch', 'Once', 'Euphie trusts him completely. He shoots her.', 'Euphie'],
    ['peter', 'Once', 'In the black suit, he humiliates Eddie and Mary Jane.', 'The black suit'],
  ],
  lie: [
    ['zuko', 'Once', 'He hides that he hired an assassin, then admits it.', 'The apology'],
    ['magneto', 'No', 'He tells Raven to her face that she is no longer one of them.', 'Leaving Raven'],
  ],
  innocent: [
    ['wolverine', 'No', 'His unit turns on villagers. He quits.', 'Walking away'],
    ['horikita', 'No', 'She turns down a deal that punishes the wrong boy.', 'Refusing the deal'],
    ['euphemia', 'No', 'She orders both sides to stop. Later she is forced to do worse.', 'Cease fire'],
    ['ichinose', 'No', 'She protects rivals who will not help her.', 'Helping Class C anyway'],
    ['zuko', 'Yes', 'He burns homes on a peaceful island to find Aang.', 'Kyoshi Island'],
    ['harry', 'Once', 'He takes over a goblin’s mind because he is in the way.', 'Imperius in Gringotts'],
    ['lex', 'Once', 'He hires men to bug his father. They take hostages.', 'Bugging his father'],
  ],
};
