import type { UniverseId } from '../types';

/**
 * Universe webs: who is tied to whom, and how. Hand-written, canon first.
 * Ties name characters by id; a tie only shows when both ids are in the roster,
 * so characters can be listed here before their files exist.
 */

export type TieKind = 'family' | 'love' | 'friends' | 'mentor' | 'rivals' | 'enemies' | 'betrayal' | 'manipulation' | 'saved';

export const TIE_KINDS: Record<TieKind, { name: string; color: string; dark?: boolean }> = {
  family: { name: 'Family', color: '#e8b04a' },
  love: { name: 'Love', color: '#ff6fa3' },
  friends: { name: 'Friends', color: '#5fd18b' },
  mentor: { name: 'Mentor', color: '#6fb6ff' },
  saved: { name: 'Saved', color: '#7ff0e0' },
  rivals: { name: 'Rivals', color: '#b48cff' },
  enemies: { name: 'Enemies', color: '#ff4a3d' },
  betrayal: { name: 'Betrayal', color: '#ff8a2a', dark: true },
  manipulation: { name: 'Manipulation', color: '#d257e6', dark: true },
};

export interface Tie {
  a: string;
  b: string;
  kind: TieKind;
  /** A verb phrase with a as its subject, so it reads as a sentence: 'Obi-Wan' + 'trained him'. */
  label: string;
  /** One or two sentences: the relationship and the moment that defines it. */
  text: string;
  /** Which telling, when it depends on one. */
  ver?: string;
}

export interface Web {
  /** One line on what holds this world together. */
  blurb: string;
  /** Hand-placed centres in a 1000 x 640 field. Anyone missing is placed on a ring. */
  at: Record<string, [number, number]>;
  ties: Tie[];
}

export const WEBS: Record<UniverseId, Web> = {
  xmen: {
    blurb: 'Charles offers mutants a home. Erik offers them an army. Raven and Logan make up their own minds.',
    at: { xavier: [270, 310], magneto: [730, 310], mystique: [500, 110], wolverine: [500, 520] },
    ties: [
      { a: 'xavier', b: 'magneto', kind: 'rivals', label: 'befriended him, then fought him',
        text: 'Charles helps Erik find a memory of his mother that brings him peace. On a Cuban beach they part over what to do with the men who fired on them.' },
      { a: 'xavier', b: 'mystique', kind: 'family', label: 'grew up with her',
        text: 'Charles finds Raven stealing food in his kitchen and welcomes her into his home. Growing up together does not mean they agree about hiding her skin.' },
      { a: 'mystique', b: 'magneto', kind: 'friends', label: 'left Cuba at his side',
        text: 'Erik encourages Raven to live openly in her blue skin. She joins him on the beach in Cuba.' },
      { a: 'xavier', b: 'wolverine', kind: 'friends', label: 'trusted him with the past',
        text: 'Charles needs someone who can reach his younger self. Logan knows what his teacher once did for him and volunteers to return the favor.' },
    ],
  },
  cg: {
    blurb: 'A prince fighting his own empire, a friend trying to reform it and a princess who believes she can bring them together.',
    at: { lelouch: [290, 330], suzaku: [710, 330], kallen: [390, 110], shirley: [400, 530], euphemia: [680, 105] },
    ties: [
      { a: 'euphemia', b: 'suzaku', kind: 'love', label: 'chose him as her knight',
        text: 'Euphemia chooses a Japanese soldier in front of the very people who question his right to serve. Their feelings for each other outgrow the appointment.' },
      { a: 'lelouch', b: 'euphemia', kind: 'family', label: 'nearly made peace with his half-sister',
        text: 'Her offer wins him over. Then his Geass activates during a terrible example, forcing her to give the order that destroys their agreement.' },
      { a: 'lelouch', b: 'suzaku', kind: 'friends', label: 'grew up as his best friend',
        text: 'They became best friends as boys in Japan, just before Britannia invaded. In the end Suzaku puts on the Zero mask to carry out the Zero Requiem Lelouch planned.' },
      { a: 'suzaku', b: 'lelouch', kind: 'betrayal', label: 'handed him to the Emperor',
        text: 'After Euphemia dies, Suzaku unmasks Zero and delivers Lelouch to Emperor Charles, who rewrites his memories. Suzaku is made a Knight of the Round for it.' },
      { a: 'kallen', b: 'lelouch', kind: 'friends', label: "flew as Zero's ace",
        text: "Kallen flies the Guren as Zero's ace and his most loyal fighter. When the Black Knights turn on him, Lelouch pushes her away and tells her to live." },
      { a: 'shirley', b: 'lelouch', kind: 'love', label: 'loved him twice',
        text: 'Shirley loves Lelouch even after Narita kills her father, so he erases her memories of him. When they come back, she chooses him again, just before Rolo shoots her.' },
      { a: 'suzaku', b: 'kallen', kind: 'rivals', label: 'fought her all war',
        text: "The two best pilots of the war fight on opposite sides, and their duels decide battle after battle. They meet one last time in the skies over the final battle." },
    ],
  },

  sw: {
    blurb: 'Two Sith Masters and the apprentices they used up, the Jedi who failed to see it, and the son who brought Anakin back.',
    at: {
      palpatine: [500, 95], maul: [170, 120], dooku: [830, 120],
      obiwan: [190, 360], anakin: [500, 320], mace: [810, 360],
      luke: [330, 550], yoda: [680, 550], ahsoka: [345, 215], grievous: [655, 205],
    },
    ties: [
      { a: 'dooku', b: 'grievous', kind: 'mentor', label: 'trained him to fight Jedi',
        text: 'Dooku teaches Grievous lightsaber combat. He also sends the general to settle his feud with the Nightsisters.' },
      { a: 'obiwan', b: 'grievous', kind: 'enemies', label: 'hunted him to Utapau',
        text: 'After repeated clashes during the Clone Wars, Obi-Wan kills Grievous with a blaster on Utapau.' },
      { a: 'obiwan', b: 'anakin', kind: 'mentor', label: 'trained him',
        text: 'Obi-Wan trains Anakin from a boy and calls him his brother. When Anakin falls, they duel on Mustafar and Obi-Wan leaves him burning.' },
      { a: 'palpatine', b: 'anakin', kind: 'manipulation', label: 'groomed him',
        text: "For years Palpatine poses as Anakin's friend and confidant. He uses Anakin's fear of losing Padmé to turn him, then names him Darth Vader." },
      { a: 'anakin', b: 'luke', kind: 'family', label: 'came back to save him',
        text: 'Luke refuses to believe his father is beyond saving. On the second Death Star, Vader throws the Emperor down the shaft to save his son and dies as Anakin.' },
      { a: 'palpatine', b: 'maul', kind: 'betrayal', label: 'raised and discarded him',
        text: 'Sidious raises Maul as his apprentice, then replaces him with Dooku after Naboo. When Maul returns in The Clone Wars, Sidious kills his brother Savage and beats him on Mandalore.',
        ver: 'The Phantom Menace, The Clone Wars' },
      { a: 'palpatine', b: 'dooku', kind: 'manipulation', label: 'used and sacrificed him',
        text: 'Dooku becomes Darth Tyranus and the face of the Separatists. Aboard the Invisible Hand, Palpatine urges Anakin to kill him, trading Dooku for a younger apprentice.' },
      { a: 'maul', b: 'obiwan', kind: 'enemies', label: 'killed his master',
        text: 'On Naboo, Maul kills Qui-Gon Jinn and Obi-Wan cuts him in half. Maul survives, kills Duchess Satine in front of him, and finally dies in his arms on Tatooine.',
        ver: 'The Phantom Menace, The Clone Wars, Rebels' },
      { a: 'mace', b: 'palpatine', kind: 'enemies', label: 'tried to arrest him',
        text: 'Once Anakin reveals that Palpatine is a Sith Lord, Mace leads the Jedi to arrest him. He defeats Palpatine and is about to kill him when Anakin intervenes.' },
      { a: 'anakin', b: 'mace', kind: 'betrayal', label: 'cut off his hand',
        text: 'Mace never fully trusts Anakin and keeps him from the rank of Master. As Mace stands over the beaten Palpatine, Anakin cuts off his hand and Palpatine throws him from the window.' },
      { a: 'yoda', b: 'palpatine', kind: 'enemies', label: 'fought him in the Senate',
        text: 'After Order 66, Yoda confronts Darth Sidious in the Senate chamber. Neither can win, and Yoda goes into exile on Dagobah.' },
      { a: 'yoda', b: 'luke', kind: 'mentor', label: 'trained him on Dagobah',
        text: 'Yoda trains Luke on Dagobah and warns him not to rush to Cloud City. Dying, he confirms that Vader is his father.' },
      { a: 'yoda', b: 'dooku', kind: 'enemies', label: 'taught him, then fought him',
        text: 'Yoda taught Dooku as a young Jedi. They duel on Geonosis, and Dooku escapes by dropping a pillar on the wounded Anakin and Obi-Wan, so Yoda has to let him go.' },
      { a: 'dooku', b: 'anakin', kind: 'enemies', label: 'took his arm',
        text: "On Geonosis, Dooku cuts off Anakin's arm. Three years later Anakin takes both of Dooku's hands and, at Palpatine's urging, executes him unarmed." },
      { a: 'obiwan', b: 'luke', kind: 'mentor', label: 'set him on the path',
        text: "Obi-Wan watches over Luke on Tatooine for years, then gives him his father's lightsaber. He lets Vader strike him down and guides Luke as a voice in the Force." },
      { a: 'palpatine', b: 'luke', kind: 'enemies', label: 'tried to turn him',
        text: 'On the second Death Star, the Emperor tries to turn Luke to the dark side. When Luke refuses, he tortures him with lightning until Vader stops him.' },
      { a: 'mace', b: 'yoda', kind: 'friends', label: 'led the Council with him',
        text: 'Mace and Yoda lead the Jedi Council through the Clone Wars. Both have doubts about Anakin, and both miss the Sith hiding in the Senate.' },
      { a: 'anakin', b: 'ahsoka', kind: 'mentor', label: 'trained her',
        text: 'Anakin trains Ahsoka through the Clone Wars and stands by her when the Jedi do not. Years later they meet again on Malachor, where he is Vader and she refuses to leave him.',
        ver: 'The Clone Wars, Rebels' },
      { a: 'maul', b: 'ahsoka', kind: 'enemies', label: 'asked her to join him',
        text: 'On Mandalore, Maul asks Ahsoka to help him stop Sidious and warns her about Anakin. She fights and captures him, then lets him loose when the clones turn on her.',
        ver: 'The Clone Wars' },
      { a: 'obiwan', b: 'ahsoka', kind: 'friends', label: 'fought beside her',
        text: 'Obi-Wan trained the man who trains Ahsoka, and they fight side by side in the Clone Wars. He also sits on the Council that expels her.',
        ver: 'The Clone Wars' },
    ],
  },

  atla: {
    blurb: 'A banished prince hunts the Avatar. The waterbender who helps the Avatar escape will one day save the prince’s life too.',
    at: { iroh: [230, 160], azula: [770, 160], zuko: [500, 330], aang: [300, 535], katara: [700, 535], toph: [885, 350] },
    ties: [
      { a: 'katara', b: 'aang', kind: 'saved', label: 'brought him back with spirit water',
        text: 'After Azula strikes Aang with lightning, Katara uses the water she has carried from the North Pole to save him.' },
      { a: 'zuko', b: 'katara', kind: 'saved', label: 'took a lightning strike for her',
        text: 'Azula aims at Katara during the duel. Zuko intercepts the bolt and Katara heals him after subduing Azula.' },
      { a: 'iroh', b: 'zuko', kind: 'mentor', label: 'raised him like a son',
        text: 'Iroh follows Zuko into exile and teaches him what his father never did. Zuko betrays him at Ba Sing Se, and Iroh forgives him the moment he comes back.' },
      { a: 'azula', b: 'zuko', kind: 'rivals', label: "fought him for their father's favor",
        text: "Azula is their father's favorite and makes sure Zuko feels it. They settle it in an Agni Kai on the day of her coronation, and she breaks." },
      { a: 'zuko', b: 'aang', kind: 'friends', label: 'hunted him, then taught him',
        text: 'Zuko spends two seasons hunting the Avatar to win back his honor. After the eclipse he joins Aang, teaches him firebending, and they learn its meaning from the dragons.' },
      { a: 'iroh', b: 'azula', kind: 'enemies', label: 'held her off',
        text: 'Iroh sees through Azula from the start. Under Ba Sing Se he holds her off so Katara can escape with the wounded Aang, and is taken prisoner.' },
      { a: 'azula', b: 'aang', kind: 'enemies', label: 'struck him down',
        text: 'Azula takes Ba Sing Se without a war and hits Aang with lightning as he enters the Avatar State. Katara barely saves him with spirit water.' },
      { a: 'toph', b: 'aang', kind: 'mentor', label: 'taught him earthbending',
        text: 'Toph runs away from home to be Aang’s teacher. Earth is the hardest element for him, and she refuses to go easy on him.' },
      { a: 'toph', b: 'katara', kind: 'friends', label: 'fought with her, then leaned on her',
        text: 'Toph hates being mothered and Katara hates her scams. Toph later admits that Katara cares for her more than her own mother ever did, and Katara helps her write home.' },
      { a: 'toph', b: 'zuko', kind: 'friends', label: 'believed him first',
        text: 'When Zuko asks to join, Toph is the only one who believes him. He burns her feet by accident when she visits his camp, and she still agrees to let him in.' },
      { a: 'iroh', b: 'toph', kind: 'friends', label: 'shared tea with a stranger',
        text: 'Iroh meets Toph on the road and makes her tea. Their talk about accepting help sends her back to her friends, with some advice for him about his nephew.' },
    ],
  },

  bat: {
    blurb: 'A billionaire who wears a mask, a madman who says they are the same, and the city\'s brightest hope, who split in two. The butler and the thief see the man under the mask.',
    at: { bruce: [500, 140], joker: [265, 470], harvey: [735, 470], alfred: [150, 185], selina: [850, 185] },
    ties: [
      { a: 'joker', b: 'bruce', kind: 'enemies', label: 'calls him his other half',
        text: 'The Joker builds his schemes around making Batman break his one rule. Batman has had chance after chance to kill him and never takes it.',
        ver: 'Every version' },
      { a: 'bruce', b: 'harvey', kind: 'friends', label: 'believed in him',
        text: 'Bruce backs Harvey as the hope of Gotham. In The Animated Series they are old friends; in The Dark Knight, Batman takes the blame for Two-Face\'s killings to save Harvey\'s name.',
        ver: 'Batman: The Animated Series, The Dark Knight (2008)' },
      { a: 'joker', b: 'harvey', kind: 'manipulation', label: 'made him Two-Face',
        text: 'After Rachel dies, the Joker visits Harvey in hospital and talks him into revenge. It is his proof that anyone can fall.',
        ver: 'The Dark Knight (2008)' },
      { a: 'alfred', b: 'bruce', kind: 'family', label: 'raised him',
        text: 'Alfred brings Bruce up after his parents are murdered and keeps his secret as Batman. He leaves when he cannot bear to bury him too, and finds him alive in Florence.',
        ver: 'The Dark Knight trilogy' },
      { a: 'selina', b: 'bruce', kind: 'love', label: 'betrayed him, then came back',
        text: 'Selina robs Bruce, then leads Batman into Bane’s trap. He trusts her again anyway. She comes back to save his life, and at the end they are together in Florence.',
        ver: 'The Dark Knight Rises (2012)' },
    ],
  },

  dd: {
    blurb: 'Three men who each say they are saving Hell\'s Kitchen, and the woman who keeps asking one of them to go further.',
    at: { matt: [500, 140], frank: [265, 470], fisk: [735, 470], elektra: [850, 185] },
    ties: [
      { a: 'matt', b: 'fisk', kind: 'enemies', label: 'fights him for the city',
        text: 'Matt and Fisk both claim to be saving Hell\'s Kitchen. In season 3 Fisk learns who Daredevil is and turns the city against him with an impostor; in Born Again he is mayor.',
        ver: 'Daredevil, Daredevil: Born Again' },
      { a: 'frank', b: 'matt', kind: 'rivals', label: 'dared him to kill',
        text: 'Frank kills the criminals Matt only beats. On a rooftop he chains Matt up and puts a gun in his hand, and neither man ever convinces the other.',
        ver: 'Daredevil, season 2' },
      { a: 'fisk', b: 'frank', kind: 'manipulation', label: 'used him in prison',
        text: 'Inside prison, Fisk points Frank at a rival boss and then lets him escape, keeping a weapon he can aim at his enemies.',
        ver: 'Daredevil, season 2' },
      { a: 'elektra', b: 'matt', kind: 'love', label: 'loved him, and died for him',
        text: 'Stick sends Elektra to recruit Matt, and she falls for him. She kills and he will not, so they keep breaking apart. She dies saving him, and the Hand bring her back to fight him.',
        ver: 'Daredevil season 2, The Defenders' },
    ],
  },

  spider: {
    blurb: 'Every Peter loses someone. These are the people who shaped him, across the Raimi, Amazing, MCU and Spectacular tellings.',
    at: { peter: [500, 320], gwen: [215, 200], norman: [785, 160], eddie: [785, 490] },
    ties: [
      { a: 'peter', b: 'gwen', kind: 'love', label: 'loved and lost her',
        text: 'In The Amazing Spider-Man films Gwen knows his secret and fights beside him, and he cannot catch her in time. In The Spectacular Spider-Man she is the friend he slowly realises he loves.',
        ver: 'The Amazing Spider-Man films, The Spectacular Spider-Man' },
      { a: 'norman', b: 'peter', kind: 'enemies', label: 'turned on him',
        text: "In the Raimi films Norman treats Peter almost like a son before the Goblin tries to kill him. In No Way Home, the Goblin kills Aunt May.",
        ver: 'Spider-Man (2002), Spider-Man: No Way Home (2021)' },
      { a: 'eddie', b: 'peter', kind: 'enemies', label: 'turned on him as Venom',
        text: "In The Spectacular Spider-Man Eddie is Peter's oldest friend, and the symbiote turns his resentment into Venom. In Spider-Man 3 he is a rival photographer whom Peter gets fired.",
        ver: 'The Spectacular Spider-Man, Spider-Man 3 (2007)' },
    ],
  },

  hp: {
    blurb: 'Harry has two friends he can count on. Across the castle, a boy who grew up despising him is learning what serving Voldemort costs.',
    at: { dumbledore: [230, 125], snape: [520, 105], harry: [450, 315], ron: [240, 520], hermione: [610, 520], draco: [825, 365], voldemort: [805, 120] },
    ties: [
      { a: 'voldemort', b: 'harry', kind: 'enemies', label: 'tried to kill him as a baby',
        text: 'Voldemort acts on a prophecy. Lily dies protecting Harry and the curse rebounds on its caster.' },
      { a: 'voldemort', b: 'draco', kind: 'manipulation', label: 'ordered him to kill Dumbledore',
        text: 'Draco faces a threat to his entire family. His attempts put Katie Bell and Ron Weasley in the hospital.' },
      { a: 'draco', b: 'dumbledore', kind: 'enemies', label: 'disarmed him on the tower',
        text: 'Dumbledore offers to protect the Malfoys. Draco starts to lower his wand before the other Death Eaters arrive.' },
      { a: 'draco', b: 'harry', kind: 'rivals', label: 'hesitated to identify him',
        text: 'After years of hostility, Draco stops short of a firm identification when Harry is brought to Malfoy Manor with a swollen face.' },
      { a: 'dumbledore', b: 'snape', kind: 'manipulation', label: 'made him his spy, and his killer',
        text: 'Snape begs Dumbledore to save Lily and spends the rest of his life as his spy. At Dumbledore\'s own request, Snape kills him on the Astronomy Tower.' },
      { a: 'snape', b: 'harry', kind: 'saved', label: 'protected him in secret',
        text: "Snape torments Harry in class for being James Potter's son while protecting him for Lily's sake. Dying, he gives Harry the memories that show it." },
      { a: 'dumbledore', b: 'harry', kind: 'mentor', label: 'guided him to the end',
        text: 'Dumbledore guides Harry for six years and hides the hardest truth: Harry must walk to his own death. At King\'s Cross, Harry forgives him.' },
      { a: 'ron', b: 'harry', kind: 'friends', label: 'became his first friend',
        text: 'Ron is the first friend Harry makes. Jealousy splits them twice, and on the Horcrux hunt Ron walks out, then comes back to pull Harry from a frozen pool.' },
      { a: 'hermione', b: 'harry', kind: 'friends', label: 'stayed when Ron left',
        text: 'Hermione becomes Harry\'s friend after the troll in their first year. When Ron walks out during the Horcrux hunt, she stays.' },
      { a: 'ron', b: 'hermione', kind: 'love', label: 'argued with her for six years',
        text: 'They argue for six years. During the Battle of Hogwarts, when Ron says they should warn the house-elves, Hermione kisses him.' },
    ],
  },

  sv: {
    blurb: 'Before the cape: a farm boy with a secret, the father who taught him to keep it, and the friend who would become Lex Luthor.',
    at: { clark: [500, 320], lana: [225, 150], lex: [775, 150], chloe: [225, 500], jonathan: [775, 500] },
    ties: [
      { a: 'clark', b: 'lex', kind: 'saved', label: 'pulled him from the river',
        text: "In the pilot, Lex's car hits Clark on a bridge and both go into the river. Clark pulls him out, and Lex spends years trying to learn how he survived." },
      { a: 'lex', b: 'clark', kind: 'betrayal', label: 'investigated him in secret',
        text: 'Clark hides his powers and Lex secretly investigates him. Each lie costs a little more trust, and the friendship slowly turns toward the rivalry everyone knows is coming.' },
      { a: 'clark', b: 'lana', kind: 'love', label: 'kept his secret from her',
        text: 'Clark has loved Lana since before the pilot but cannot tell her the truth. Her meteor rock necklace makes him weak, and his secret keeps pushing them apart.' },
      { a: 'chloe', b: 'clark', kind: 'friends', label: 'stood by him',
        text: 'Chloe runs the school paper and loves Clark quietly. At the end of season 2 she agrees to dig into his secret for Lionel Luthor, then regrets it.' },
      { a: 'jonathan', b: 'clark', kind: 'family', label: 'raised him',
        text: 'Jonathan and Martha find Clark in the meteor shower and raise him as their son. Jonathan teaches him to hide his powers, and to use them for good.' },
      { a: 'jonathan', b: 'lex', kind: 'rivals', label: 'never trusted him',
        text: 'Jonathan distrusts the Luthors from the first day and warns Clark to keep Lex at arm\'s length. Lex never wins him over.' },
      { a: 'lana', b: 'lex', kind: 'friends', label: 'ran the Talon with him',
        text: 'Lana talks Lex into saving the Talon, and they run it as partners. Years later, beyond the seasons here, she marries him.' },
      { a: 'chloe', b: 'lana', kind: 'friends', label: 'shared a home with her',
        text: 'Lana moves in with Chloe\'s family in season 2. They are close friends, and both love Clark without saying so.' },
    ],
  },

  cote: {
    blurb: 'A boy who treats people as tools, the classmates he uses, and the few who get close enough to wonder what he feels.',
    at: { ayanokoji: [500, 320], horikita: [225, 150], kushida: [775, 150], ichinose: [225, 500], kei: [775, 500] },
    ties: [
      { a: 'ayanokoji', b: 'horikita', kind: 'mentor', label: 'made her his front',
        text: "Ayanokoji lets Horikita take the credit for Class D's wins while he works behind her. Slowly she grows from a loner into the class's real leader." },
      { a: 'ayanokoji', b: 'kushida', kind: 'enemies', label: 'saw her real face',
        text: 'In the first weeks Ayanokoji sees Kushida drop her sweet act. She presses his hand to her chest and threatens to report an assault if he talks. She has wanted him expelled ever since.' },
      { a: 'kushida', b: 'horikita', kind: 'enemies', label: 'wants her expelled',
        text: "Horikita went to Kushida's middle school and knows how it ended, so Kushida wants her gone. When Kushida's mask breaks in front of the class, Horikita still fights to keep her." },
      { a: 'ayanokoji', b: 'kei', kind: 'manipulation', label: 'made her his pawn',
        text: 'On the cruise, Ayanokoji learns Kei hides a past of being bullied and turns it into leverage. She becomes his secret eyes inside Class D.' },
      { a: 'ayanokoji', b: 'kei', kind: 'love', label: 'saved her, then dated her',
        text: 'On the rooftop he rescues Kei from Ryuen and from her past. She falls for him and later becomes his girlfriend, though what he feels is never clear.' },
      { a: 'ayanokoji', b: 'ichinose', kind: 'saved', label: 'talked her back',
        text: 'When Sakayanagi spreads rumours about her past, Ichinose stops coming to school. Ayanokoji visits her and talks her back, and she falls for him.' },
      { a: 'ichinose', b: 'horikita', kind: 'friends', label: 'allied with her',
        text: 'Ichinose leads Class B and Horikita leads Class D. In their first year the two classes work together against Ryuen and Sakayanagi.' },
    ],
  },
};
