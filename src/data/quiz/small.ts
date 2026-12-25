import type { Scenario } from '../quiz';

export const small: Scenario[] = [
  {
    id: 'draco', moment: "The slur",
    you: "Hermione Granger says, in front of both teams, that her side earned their places while your father bought yours. People are starting to laugh.",
    canon: { text: "Insult the family she comes from.", cost: "The laughing stops. You wanted it to hurt, and it did." },
    alts: [
      { text: "Laugh it off and get on your broom.", cost: "You look a little foolish for a minute. That is all.", ratings: [0,0,2,1,0, 4,0,3,1,0] },
      { text: "Admit she has a point.", cost: "Your own team stares at you. She has nothing left to say.", ratings: [0,1,0,2,0, 4,0,3,2,0] },
    ],
  },
  {
    id: 'kushida', moment: "Her old class",
    you: "Everyone in your class trusts you with their secrets. Now they have found out what you really think of them, and they are all turning on you at once.",
    canon: { text: "Tell everybody everyone else’s secrets.", cost: "Nobody is looking at you any more. The class never recovers." },
    alts: [
      { text: "Say sorry and take what comes.", cost: "It is a miserable year. Their secrets stay safe.", ratings: [0,1,0,3,0, 4,0,4,3,0] },
      { text: "Say nothing and change schools.", cost: "You get a clean start. They never get an apology.", ratings: [0,0,3,1,0, 4,0,4,1,0] },
    ],
  },
  {
    id: 'horikita', moment: "Splitting the cost",
    you: "A classmate you cannot stand has just failed a test and will be expelled. The teacher will save him for 100,000 points. You could cover half of it.",
    canon: { text: "Pay half, and say it was for your own plan.", cost: "He stays. You are poorer, and he never learns you were kind to him." },
    alts: [
      { text: "Let him go. He should have studied.", cost: "You keep your points. He loses his place.", ratings: [2,0,3,0,0, 4,0,4,0,0] },
      { text: "Pay, and make sure he owes you.", cost: "He stays, and now he has to do what you say.", ratings: [1,2,4,1,0, 4,0,4,1,2] },
    ],
  },
  {
    id: 'ichinose', moment: "The public confession",
    you: "You once shoplifted, and a rival has found out. She stands in front of your whole class and demands that you admit it, pay up and step down as leader.",
    canon: { text: "Admit it, and stay on as leader.", cost: "Everyone knows now. They get to decide if they still trust you." },
    alts: [
      { text: "Say she made it up.", cost: "Your class believes you. You have to keep lying to them.", ratings: [1,0,4,0,0, 3,0,4,0,1] },
      { text: "Spread something worse about her.", cost: "The room turns on her instead. Nobody asks if it is true.", ratings: [3,0,3,0,3, 3,0,4,0,3] },
    ],
  },
  {
    id: 'lana', moment: "Lying to Chloe",
    you: "Your friend Chloe likes Clark, and you kissed him last night. Now she is teasing you about going to a wedding with him.",
    canon: { text: "Say you are only going as friends.", cost: "You get out of an awkward talk. She will find out another way." },
    alts: [
      { text: "Tell her about the kiss.", cost: "It is a bad afternoon. At least she hears it from you.", ratings: [0,1,1,3,0, 4,0,3,2,0] },
      { text: "Say Clark was the one who started it.", cost: "She is angry at him now, and not at you.", ratings: [2,0,4,0,1, 4,0,4,0,2] },
    ],
  },
  {
    id: 'kei', moment: "Borrowed boyfriend",
    you: "You were bullied for years. At this school the most popular boy in class is pretending to be your boyfriend, and nobody dares touch you.",
    canon: { text: "Keep the act going and run the class.", cost: "You are safe. He is stuck in a lie that only helps you." },
    alts: [
      { text: "End it and tell people the truth.", cost: "He is free. You have nothing to hide behind.", ratings: [0,1,0,2,0, 4,0,3,4,0] },
      { text: "Keep it up, and use it to shield the next target.", cost: "Somebody else gets protected too. Both of you are still lying.", ratings: [1,3,2,4,0, 4,0,3,2,1] },
    ],
  },
  {
    id: 'chloe', moment: "Looking for his mother",
    you: "Your friend is adopted and knows nothing about his birth parents. You are good at finding people. He has not asked you to look.",
    canon: { text: "Post his details online to help him.", cost: "You meant well. His private life is out there for anyone to read." },
    alts: [
      { text: "Ask him first.", cost: "He might say no. Then you have to leave it alone.", ratings: [0,1,0,3,0, 4,0,4,0,0] },
      { text: "Look in secret, and write a story about it.", cost: "You get your story. He reads about himself in the paper.", ratings: [2,1,4,0,0, 4,0,4,0,3] },
    ],
  },
  {
    id: 'clark', moment: "Using Lex",
    you: "A company is about to bulldoze the caves that hold the only clue to where you come from. Your friend Lex could stop it, but only by fighting his own father.",
    canon: { text: "Ask for his help, and hide the real reason.", cost: "You get the caves. He goes to war with his father without knowing why." },
    alts: [
      { text: "Tell him the truth and let him decide.", cost: "He knows your biggest secret now. If he helps, he knows what for.", ratings: [0,2,1,3,0, 4,0,4,3,0] },
      { text: "Wreck the machines at night.", cost: "The caves are safe for a while. Somebody else gets the blame.", ratings: [2,1,3,1,0, 4,0,4,1,3] },
    ],
  },
  {
    id: 'hermione', moment: "The jinxed list",
    you: "You are setting up a secret study group under a cruel headmistress. Everybody is about to sign the list. You know a curse that would mark anyone who tells.",
    canon: { text: "Curse the list and say nothing about it.", cost: "The group is safer. They all signed up for something you hid." },
    alts: [
      { text: "Curse it, but warn them before they sign.", cost: "A few people walk out. The ones who stay knew the deal.", ratings: [1,3,1,3,0, 4,0,4,0,1] },
      { text: "Trust them. Leave it as a plain list.", cost: "Nobody gets hurt by you. One bad day could sink the group.", ratings: [0,1,0,3,0, 4,0,4,2,0] },
    ],
  },
  {
    id: 'ron', moment: "The cold shoulder",
    you: "Your best friend’s name has been drawn for a famous and deadly tournament. He swears he did not enter. It looks like he left you out.",
    canon: { text: "Stop speaking to him.", cost: "He faces it without his best friend. You are proving a point." },
    alts: [
      { text: "Believe him, and help him get ready.", cost: "You swallow your pride. He does not have to do it alone.", ratings: [0,2,0,4,0, 4,0,3,2,0] },
      { text: "Tell everyone he cheated.", cost: "People finally listen to you. They are horrible to him for weeks.", ratings: [2,0,3,0,3, 4,0,3,0,2] },
    ],
  },
  {
    id: 'jonathan', moment: "Fake papers",
    you: "You found a little boy in a field after a meteor shower, and nobody can know where he came from. A rich man offers you fake adoption papers. He will want something back one day.",
    canon: { text: "Take the papers and keep the boy.", cost: "He has a home. You owe a favor to a dangerous man." },
    alts: [
      { text: "Hand him over to the authorities.", cost: "You did it by the book. You will never know what happened to him.", ratings: [2,1,1,2,0, 4,0,4,2,0] },
      { text: "Tell the rich man what the boy is, for a price.", cost: "The farm is saved. The boy belongs to somebody else.", ratings: [4,0,4,0,0, 4,0,4,0,4] },
    ],
  },
  {
    id: 'katara', moment: "The scroll",
    you: "Pirates are selling a scroll that could teach you the waterbending your people lost. You cannot afford it. They did not pay for it either.",
    canon: { text: "Steal it.", cost: "You have your people’s bending back. The pirates come after your friends too." },
    alts: [
      { text: "Leave it, and learn on your own.", cost: "It will take years. Nobody chases you.", ratings: [0,0,0,2,0, 4,0,4,3,0] },
      { text: "Steal it, and sink their ship so they cannot follow.", cost: "Nobody follows you. Some of them could not swim.", ratings: [4,1,4,0,1, 4,0,4,0,4] },
    ],
  },
  {
    id: 'euphemia', moment: "Her knight",
    you: "You must choose your personal knight in front of the whole court. The best soldier you know is Japanese, and the court thinks he is beneath them.",
    canon: { text: "Choose him, right in front of them.", cost: "He gets the place he earned. The court will not forgive you for it." },
    alts: [
      { text: "Pick a noble nobody will object to.", cost: "It goes smoothly. He watches from the back.", ratings: [1,0,3,1,0, 4,0,4,0,0] },
      { text: "Choose him, if he hides where he is from.", cost: "He gets the job. He has to be ashamed of himself to keep it.", ratings: [2,1,3,1,0, 4,0,4,0,2] },
    ],
  },
  {
    id: 'norman', moment: "The father",
    you: "Your son is desperate for you to be proud of him. You have noticed that he works hardest when you are not.",
    canon: { text: "Only praise him when he wins.", cost: "He does win more. He thinks you love the winning." },
    alts: [
      { text: "Tell him you are proud either way.", cost: "He may push himself less. He stops being afraid of you.", ratings: [0,2,0,4,0, 4,0,3,0,0] },
      { text: "Keep comparing him to his smarter friend.", cost: "He works all night. He starts to hate them both.", ratings: [2,0,3,0,1, 4,0,3,0,2] },
    ],
  },
  {
    id: 'mace', moment: "Not a Master",
    you: "A politician you do not trust has forced his young favorite onto your council. You cannot refuse. Everybody is waiting to hear if he gets the title that goes with it.",
    canon: { text: "Give him the seat, but refuse him the title.", cost: "You made your point. He is humiliated in front of everyone." },
    alts: [
      { text: "Give him both, and tell him your worries alone.", cost: "He keeps his pride. The politician gets his way today.", ratings: [0,2,0,3,0, 4,1,3,1,0] },
      { text: "Refuse, and tell the room he is a spy.", cost: "Nobody will trust him again. You have no proof.", ratings: [2,0,1,1,2, 4,1,3,0,2] },
    ],
  },
  {
    id: 'joker', moment: "Joker's Favor",
    you: "An ordinary man swears at you in traffic. He has no idea who you are. You catch up with him, and when he sees your face he begs for his life.",
    canon: { text: "Let him go, if he owes you a favor one day.", cost: "He goes home. For years, every phone call might be you." },
    alts: [
      { text: "Drive on. It was only traffic.", cost: "He forgets about it by dinner. So do you.", ratings: [0,0,0,2,0, 4,0,4,0,0] },
      { text: "Hurt him a little, so he learns some manners.", cost: "He will never swear at anybody again.", ratings: [3,0,2,0,3, 4,0,4,0,3] },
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
    id: 'toph', moment: "Easy money",
    you: "Your friends are short of money. You can feel every trick a street gambler plays, so you have been cheating the cheats. Now you have enough to eat, and you are having a wonderful time.",
    canon: { text: "Keep going. It is the best fun in weeks.", cost: "You are rich. Soon there is a poster with your face on it." },
    alts: [
      { text: "Stop now that everyone can eat.", cost: "Nobody comes looking for you. It is a much duller week.", ratings: [0,2,1,3,0, 4,0,3,1,0] },
      { text: "Give back what you do not need.", cost: "The cheats get some of it too. You sleep fine.", ratings: [0,2,0,3,0, 4,0,3,2,0] },
    ],
  },
];
