# Duality v3 | Full cast review

All 41 existing characters, 283 entries. Run `npm run test:v3` and `node tools/audit-moments.mjs` to reproduce. No change to the scoring formulas during this migration. The deployed interface still uses v2.

Conduct measures severity. Purpose reflects motivation. Both are rounded from 0 to 100. Positions pool each selected scene once. A provisional label changes under more than a third of eligible single-scene omissions, or lacks enough evidence for the check. Fewer than three eligible entries in a continuity means insufficient evidence for a trajectory.

## Code Geass

| Character | Conduct | Purpose | Identity | Provisional | Trajectory |
|---|---:|---:|---|---|---|
| Lelouch | 80 | 56 | protective aims, harmful means | No | final reversal |
| Kallen | 30 | 72 | self-sacrificing protector | No | mixed |
| Shirley | 18 | 77 | protective | Yes | mixed |
| Suzaku | 63 | 76 | protective aims, harmful means | No | final reversal |

## Star Wars

| Character | Conduct | Purpose | Identity | Provisional | Trajectory |
|---|---:|---:|---|---|---|
| Palpatine | 95 | 10 | instrumental harm | No | persistently dark |
| Anakin | 74 | 40 | harm driven by self-interest | No | final reversal |
| Maul | 65 | 21 | deliberate cruelty | Yes | mixed |
| Dooku | 78 | 15 | instrumental harm | Yes | mixed |
| Luke | 18 | 76 | self-sacrificing protector | No | mixed |
| Mace | 59 | 80 | protective aims, harmful means | Yes | low variation |
| Obi-Wan | 30 | 81 | self-sacrificing protector | No | mixed |
| Yoda | 38 | 73 | inclined to protect | Yes | mixed |

## Avatar

| Character | Conduct | Purpose | Identity | Provisional | Trajectory |
|---|---:|---:|---|---|---|
| Zuko | 31 | 65 | torn between self-interest and care | No | sustained recovery |
| Iroh | 33 | 67 | compassion alongside serious harm | Yes | recorded shift |
| Aang | 46 | 76 | self-sacrificing protector | Yes | low variation |
| Azula | 94 | 11 | instrumental harm | No | persistently dark |

## Harry Potter

| Character | Conduct | Purpose | Identity | Provisional | Trajectory |
|---|---:|---:|---|---|---|
| Snape | 45 | 56 | self-sacrificing protector | No | book rising |
| Dumbledore | 53 | 76 | inclined to protect | Yes | book mixed |
| Harry | 41 | 73 | compassion alongside serious harm | No | book mixed, film mixed |
| Hermione | 53 | 85 | protective aims, harmful means | No | book mixed, film mixed |
| Ron | 19 | 67 | self-sacrificing protector | No | book mixed, film mixed |

## Daredevil

| Character | Conduct | Purpose | Identity | Provisional | Trajectory |
|---|---:|---:|---|---|---|
| Matt Murdock | 30 | 70 | self-sacrifice and cruelty | No | unresolved fall |
| Frank Castle | 84 | 36 | harm driven by self-interest | No | sustained fall |
| Wilson Fisk | 68 | 44 | instrumental harm | Yes | unresolved fall |

## Batman

| Character | Conduct | Purpose | Identity | Provisional | Trajectory |
|---|---:|---:|---|---|---|
| Bruce Wayne | 28 | 80 | self-sacrificing protector | No | Nolan mixed, DCAU low variation, Telltale insufficient |
| Harvey Dent | 48 | 46 | compassion alongside serious harm | No | DCAU insufficient, Telltale insufficient, Nolan unresolved fall |
| The Joker | 79 | 13 | deliberate cruelty | No | Telltale vigilante insufficient, Telltale villain insufficient, DCAU persistently dark, Nolan persistently dark |

## Spider-Man

| Character | Conduct | Purpose | Identity | Provisional | Trajectory |
|---|---:|---:|---|---|---|
| Gwen Stacy | 8 | 80 | protective | No | Raimi insufficient, Spectacular mixed, Amazing insufficient |
| Norman Osborn | 79 | 14 | instrumental harm | No | Raimi persistently dark, Spectacular persistently dark, Amazing insufficient |
| Peter Parker | 44 | 68 | self-sacrifice and cruelty | No | Raimi mixed, Spectacular insufficient, Amazing insufficient, MCU insufficient |
| Eddie Brock | 53 | 35 | torn between self-interest and care | Yes | Spectacular sustained fall |

## Smallville

| Character | Conduct | Purpose | Identity | Provisional | Trajectory |
|---|---:|---:|---|---|---|
| Clark Kent | 38 | 70 | inclined to protect | No | mixed |
| Chloe Sullivan | 20 | 66 | inclined to protect | No | mixed |
| Jonathan Kent | 8 | 84 | protective | No | mixed |
| Lana Lang | 8 | 49 | mixed motives | No | mixed |
| Lex Luthor | 33 | 51 | compassion alongside serious harm | No | final reversal |

## Classroom of the Elite

| Character | Conduct | Purpose | Identity | Provisional | Trajectory |
|---|---:|---:|---|---|---|
| Ayanokoji | 35 | 45 | compassion alongside serious harm | No | anime mixed, novel mixed |
| Ichinose | 0 | 67 | inclined to protect | No | anime low variation, novel low variation |
| Kei | 18 | 58 | mixed motives | No | anime mixed |
| Kushida | 58 | 16 | deliberate cruelty | No | anime sustained fall, novel insufficient |
| Horikita | 3 | 66 | inclined to protect | Yes | anime mixed |

## Interpretation for the interface

* Frank's [rescue of Donny](https://www.incaseofsurvival.com/marvels-the-punisher-3-am-recap-s1e1/) takes the unscored park slot. Preserve the shooting as context. Conduct rises from 81 to 84 and purpose from 24 to 36. His new sustained fall describes the two violent decisions following the rescue. Omitting the rescue, the trap or the carousel changes the trajectory. Five of six choices remain severe. The [original blind evaluation](MODEL-REVIEW.md) remains intact.
* Separate film, animation and game histories even when their portraits are pooled. Keep Telltale Joker routes distinct. For Classroom of the Elite, assignments follow the selected anime and novel evidence, without assuming that every adapted choice is identical. Missing evidence in one version is not proof that a scene never occurs there.
* Show the selected story cutoff for Smallville. Lex's final reversal refers to accepting Clark's explanation in season three. It says nothing about the end of the series.
* Peter's high-impact black suit scene combines several acts. Make the underlying scenes visible for labels such as self-sacrifice and cruelty. Norman's glider death and displaced Goblin are scored within the existing Raimi character selection.
* Preserve original still numbers. New v3 scenes awaiting art are The hostage vote, Hiring the assassin, The prophecy, Staying with Harry and Saving Donny. All other existing illustrated moments retain their indices.

## Sensitivity review

11 provisional identities. Rating changes shifted the position by at least two points in 608 of 1,780 eligible trials, changed the identity in 71 of 2,931 and changed the trajectory in 70 of 2,227. Impact changes did so in 92 of 477, 16 of 477 and 1 of 463 trials respectively. Raising The father's impact from 3 to 4 changes Spectacular Norman from persistently dark to mixed. Each applicable continuity contributes its own trajectory trials.

The selection audit warns about concentrated evidence. Examples include Frank's violent decisions, Gwen's mild conduct and Ayanokoji's personal motivations. Review those as sample limits when writing profiles. Do not infer accuracy from stability.
