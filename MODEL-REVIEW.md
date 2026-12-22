# Duality v3 review before the blind migration

The 21 profiles cover 136 scored entries, including two zero-weight contextual events. Numbers are rounded (conduct, purpose). The baseline is local commit 33dcb85. Both the rubric and scene selection changed. The app still uses v2.

Review means removing more than a third of individual eligible choices one at a time changes the primary label. Stable only describes this omission test. The trajectory stays separate. A shared decision appears once overall and once in each relevant continuity.

| Character | Previous | Revised | Primary identity | Omission test | Trajectory |
|---|---|---|---|---|---|
| Lelouch | 80,56 | 80,56 | protective aims, harmful means | Stable | final reversal |
| Kallen | 30,71 | 30,72 | self-sacrificing protector | Stable | mixed |
| Shirley | 18,77 | 18,77 | protective | Review | mixed |
| Suzaku | 63,76 | 63,76 | protective aims, harmful means | Stable | final reversal |
| Palpatine | 95,10 | 95,10 | instrumental harm | Stable | persistently dark |
| Anakin | 74,37 | 74,40 | harm driven by self-interest | Stable | final reversal |
| Maul | 65,16 | 65,21 | deliberate cruelty | Review | mixed |
| Dooku | 78,13 | 78,15 | instrumental harm | Review | mixed |
| Luke | 18,76 | 18,76 | self-sacrificing protector | Stable | mixed |
| Mace | 59,80 | 59,80 | protective aims, harmful means | Review | low variation |
| Obi-Wan | 30,81 | 30,81 | self-sacrificing protector | Stable | mixed |
| Yoda | 38,73 | 38,73 | inclined to protect | Review | mixed |
| Zuko | 24,70 | 31,65 | torn between self-interest and care | Stable | sustained recovery |
| Iroh | 33,67 | 33,67 | compassion alongside serious harm | Review | recorded shift |
| Aang | 46,74 | 46,76 | self-sacrificing protector | Review | low variation |
| Azula | 94,11 | 94,11 | instrumental harm | Stable | persistently dark |
| Snape | 39,62 | 45,56 | self-sacrificing protector | Stable | book rising |
| Dumbledore | 53,76 | 53,76 | inclined to protect | Review | book mixed |
| Harry | 41,68 | 41,73 | compassion alongside serious harm | Stable | book mixed, film mixed |
| Hermione | 60,79 | 53,85 | protective aims, harmful means | Stable | book mixed, film mixed |
| Ron | 19,61 | 19,67 | self-sacrificing protector | Stable | book mixed, film mixed |

## What changed in the evidence

* [Snape's disclosure](https://www.hp-lexicon.org/source/the-harry-potter-novels/hbp/hbp25/) precedes his appeal for Lily. The classroom card still represents years of mistreatment as one impact-3 act. That misses the repeated cruelty threshold. Keep the adverse evidence visible alongside his primary label.
* [Hiring the assassin](https://avatar.neoseeker.com/wiki/The_Headband) replaces the low-impact Zhao duel. The war meeting and the helmsman still represent early compassion. Zuko's recovery survives every individual omission.
* [Iroh's letter](https://transcripts.foreverdreaming.org/viewtopic.php?t=36555) contextualizes his siege. It is not independent evidence of another attack. His shift depends on the siege.
* [Hermione stays with Harry](https://www.hp-lexicon.org/source/the-harry-potter-novels/dh/dh15/) replaces the forest trap. Her sample still favors protective motives. [Harry's duel](https://en.wikibooks.org/wiki/Muggles%27_Guide_to_Harry_Potter/Books/Half-Blood_Prince/Chapter_24) gets more necessity and less self-interest. The book identifies the pending curse. Shared ratings describe the common defensive choice.
* The [forest sacrifice](https://www.hp-lexicon.org/place/hogwarts-school-of-witchcraft-and-wizardry/hogwarts-grounds/forbidden-forest/), [Gringotts coercion](https://www.hp-lexicon.org/character/bogrod/), [memory modification](https://www.hp-lexicon.org/event/preparation-horcrux-hunt/) and [locket destruction](https://www.hp-lexicon.org/event/ron-destroys-the-locket-horcrux/) illustrate shared decisions. Artwork does not establish continuity. New v3 cards have no illustrated still yet.

## Sensitivity

Run `npm run test:v3` and `node tools/audit-moments.mjs`. Each trial changes one rating or impact one step. Denominators count changes to relevant intermediate inputs. A shared choice yields a journey trial for each applicable timeline. These are local stress tests, not estimates of accuracy.

| Output | Rating changes | Impact changes |
|---|---:|---:|
| Map movement of at least two points | 306 / 840 | 56 / 227 |
| Primary identity changed | 34 / 1436 | 12 / 227 |
| Journey label changed | 41 / 1226 | 0 / 248 |

Freeze the rules for the blind migration. Record the evidence and commit ratings before looking at results. Keep provisional labels and the choices behind them visible in the design review.
