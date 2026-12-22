# Duality 3.0 scoring rubric

This is the baseline for calibration. The numbers express editorial judgments about selected choices. They are neither probabilities nor a measure of a person's worth. Keep the math in the authoring tools.

## Select the evidence

Use one decision or deliberate omission at a time, in story order within one continuity. Record the scene, choice, realistic alternatives, affected groups and what the character knew then. Split different decisions when the evidence allows. Never treat a later good result as proof of good intent. Keep disputed motives explicit and compare plausible readings. Missing evidence is not a zero. Leave an unscorable decision out and flag the gap.

Score in whole steps from 0 to 4. Use 1 and 3 between the anchors below. Impact alone uses 1 to 5. Reuse existing impact for the pilot.

| Input | 0 | 2 | 4 |
|---|---|---|---|
| Harm | No damage | Serious reversible injury or distress | Death, devastation or lasting severe trauma |
| Benefit | No gain for others | Meaningful protection or relief | Life saved or lasting liberation |
| Self-interest | No personal aim | Personal gain matters | Personal gain is a driving goal |
| Benevolence | No aim to help | Others' welfare matters | Protecting others is a driving goal |
| Malice | Suffering unwanted or incidental | Suffering partly desired | Suffering is a primary goal |
| Agency | No control over the act | Substantially impaired choice | Free control |
| Necessity | Clear safer way to prevent the threat, or no threat | Safer options uncertain | No feasible less harmful response to imminent harm |
| Awareness | Harm unforeseeable | Serious risk reasonably foreseeable | Harm known or intended |
| Sacrifice | Nothing willingly risked | Meaningful personal loss accepted | Life or entire future knowingly offered |
| Rights violation | No infringement | Significant deception or intrusion | Enslavement, murder or total override of autonomy |

Impact measures how revealing the choice is across the story. Use 1 for a small clue, 3 for a substantial test and 5 for a defining commitment. Do not count casualties again here. Score harm and benefit separately across everyone affected, including enemies. A threat can cause terror even when no one dies. Score rights independently of injury. A necessary lethal defense can inflict grave harm without being murder.

Fear, grief, manipulation, loyalty, beneficiaries and confidence belong in notes. Reduce agency only for demonstrated loss of control. Under total compulsion retain the event and its consequences, but exclude it from personal scores and trajectory. Score any earlier voluntary contribution separately. Necessity concerns protection from harm, never how useful violence was for gaining power.

## Formulas

Divide the ten ratings by 4. Keep impact as the weight w.

* Conduct X = 100 max(harm, rights). Use the worse infringement once. This axis describes severity even in self-defense.
* For purpose only, adjust the part of self-interest that exceeds benevolence. Conflict = min(1, max(malice, 2 × agency × awareness × max(harm × (1 - necessity), rights))). Personal = min(self-interest, benevolence) + conflict max(0, self-interest - benevolence). Ordinary personal needs can temper credit for helping without dragging purpose below neutral. Fully necessary defense without malice or rights violations gets the same protection. With full agency and awareness at two steps of avoidable harm or infringement the full motive counts. Keep raw motives for identity.
* Purpose Y = 50 (1 + benevolence - adverse). Adverse = 0.75 max(personal, malice) + 0.25 min(personal, malice). The stronger motive dominates while the second can still move the score.
* Report the impact share with X >= 75 and benevolence >= 75. This measures the coexistence of severe conduct and protective intent. It awards no credit for successful outcomes.
* Culpability C = X × agency × awareness × (1 - 0.75 necessity). Necessity mitigates without erasing the event. The 75% cap is an editorial choice.
* Responsibility-adjusted reading L = (100 - C + Y) / 2. Use this for change over time only. The visible path uses X and Y. A high L alone cannot establish virtue.
* Position = weighted means of X and Y. The axes share conduct inputs. Benefit is display-only. Report benefit, sacrifice and the other inputs separately. Benefit cannot cancel harm, and sacrifice buys no credit. Retain the three independent editorial ethical lenses. Never feed those judgments back into the coordinates.
* Range = max L minus min L. Variability = sqrt(sum(w (L - mean L)^2) / sum(w)). Compass span = greatest pairwise XY distance / sqrt(2). Dark exposure = share of eligible weight with L <= 30. It measures the sample, not time spent in darkness.

## Moral identity

Identity describes recurring choices in the sample, independent of order. It never uses the ending or feeds back into placement. Require three eligible decisions. Average each motive with impact weights both overall and within severe conduct (X >= 75 and culpability > 25 for identity only). This keeps kindness elsewhere from recasting a harmful act as protective.

If at least two severe decisions account for at least half the weight, use only their motives. Apply the first matching rule on a 0 to 100 scale.

1. Malice >= 60 and established cruelty give deliberate cruelty. Established cruelty requires malice >= 75, X >= 50 and culpability > 25 in two choices or one with impact >= 4.
2. Benevolence >= 50 gives protective aims, harmful means.
3. Self-interest >= 75 and at least 50 points above malice gives instrumental harm.
4. Self-interest >= 60 gives harm driven by self-interest.
5. Otherwise use mixed motives behind harm.

For remaining profiles count separate eligible scenes, independent of impact. Protection means benevolence >= 75. Costly protection also requires sacrifice >= 75. Serious self-interest requires severe conduct, culpability >= 50, self-interest >= 75 and benevolence below 50. Return the first match and keep all evidence counts available.

1. Two costly protective choices and established cruelty give self-sacrifice and cruelty.
2. Two protective choices with severe conduct and culpability >= 50 give protective aims, harmful means.
3. Two protective and two seriously self-interested choices indicate tension between self-interest and care.
4. Two costly protective choices give self-sacrificing protector.
5. Overall benevolence >= 75 with malice < 25 gives protective.
6. Two protective acts with conduct <= 25 plus one seriously self-interested choice give compassion alongside serious harm.
7. Two protective choices with overall benevolence above self-interest give inclined to protect.
8. Overall self-interest >= 75 with benevolence < 25 gives self-interested. Otherwise use mixed motives.

These cutoffs and rule order are editorial hypotheses. Pooled identities summarize the sampled versions only.

Mark identities provisional with fewer than four eligible choices or when more than one third of eligible single omissions change the primary label. Secondary traits require two instances of rights infringement (rights >= 50 and culpability > 25), costly protection or low-harm protection respectively. They do not affect placement.

## Journey

Require at least three voluntary decisions. Find the largest drop from an earlier high to a later low. Keep the earliest tied pair. Recovery is final L minus that low. Divide by the drop only for drops of at least 30. Values above 100% are possible.

Supportive decisions require L >= 65 and benevolence >= 50. A dark decision has L <= 30. Label a dark ending persistently dark if at least 75% of impact is dark and no decision is supportive. Report the longest uninterrupted run of dark decisions separately.

Look for a supportive decision followed by a dark one. Corroborate the fall with two supportive decisions before a dark choice, two dark choices after a supportive one, or two consecutive supportive decisions at the end following the fall. These labels are independent of the largest numerical drop. Two or more consecutive supportive closing decisions indicate sustained recovery. One indicates a final reversal. Two consecutive dark closing decisions indicate a sustained fall. Otherwise report an unresolved fall.

Without a corroborated fall, check for an opening run of dark decisions followed by at least three choices all scoring >= 65, a supportive majority among those later choices and two supportive closing decisions. One dark opening choice gives a recorded shift. Two or more give an early turnaround. This describes the recorded sequence only. It cannot date an internal change of heart.

Otherwise report low variation for range < 20. Compare the first two readings with the last two. Rising requires both closing decisions to be supportive and each at least 25 above both opening readings. Declining requires each closing reading at least 25 below both opening readings. Otherwise report mixed, meaning no clear direction. These describe evidence, not forgiveness.

## Current review

See [the full cast report](CAST-REVIEW.md) for current results and [the earlier review](MODEL-REVIEW.md) for the blind test. Score shared choices once overall. Each timeline entry declares its continuities through the resolver in src/data/v3/continuities.ts. Pooling multiple timelines suppresses the combined journey. Use byContinuity for each distinct story. New universes require an explicit decision about membership.

The audit flags shares above 75% for mild or severe conduct, protective intent or personal gain. It checks explicitly registered background dependencies, not arbitrary natural language. Review warnings in context. They are not quotas.

## Historical notes before the corrections

### Scene coverage review after batch 2

Run `node tools/audit-moments.mjs` for all migrated profiles. Counts exclude compelled events. Mild means X <= 25 and severe means X >= 75. Max shift is the largest straight-line movement in compass points after omitting one eligible scene. A large shift can identify a defining moment. It does not prove bias.

Across 1,863 one-step rating changes, identity changes increased from 16 to 24 with the more specific labels. The single-history trajectory change count went from 21 to 22. Earlier batch reports below are historical.

* Snape moves 19.9 points without The tower. The classroom condenses years of conduct into one choice. Compare individual teaching decisions before drawing conclusions about frequency.
* The siege is Iroh's only severe decision. Removing it moves him 15.8 points and removes the evidence for a turnaround. Seek another independently documented pre-withdrawal decision before treating the early baseline as well sampled.
* Harry's pooled identity changes in five of six omissions. Prefer separate book and film interpretations. Hermione has only one mild choice in six. Check for omitted everyday acts of care.
* Dumbledore's label changes in four of six omissions. The plan overlaps several years of other choices. Check for repeated credit or blame. His broad label alone understates the cost of protection.
* Yoda's Order 66 and Aang's ocean spirit move their positions 18.3 and 17.6 points respectively. Show necessity and control alongside severity.

Select scenes across story phases, relationships, ordinary conduct and crises. Look for counterexamples to the current interpretation. Avoid equal quotas for good and bad acts. Verify any additions before changing the indexed stills. Do not remove a pivotal scene just to stabilize a label.

Review with the full chronology before publication. Check sensitivity to adjacent scores, omissions and threshold crossings. A short sample can hide reversals. Keep the calibration cases outside production until reviewed.

## Migration batch 1

The typed [v3 profiles](src/data/v3/index.ts) cover the four current Code Geass and eight Star Wars characters. The app still presents v2 scores until the other universes are ready. Each row uses the title as a key, retains the original impact and still index, and documents the editorial reading. Call `profileV3(character)` for the complete timeline and summary. Unmigrated universes return null. Keep compelled events in the timeline and omit them from personal aggregates. Suzaku's F.L.E.I.J.A. entry scores the compelled firing alone.

Run `npm run test:v3` to regenerate the comparison. This batch covers 80 illustrated decisions and one extra scene. Of 1,119 single-step rating changes, 5 changed identity and 15 changed trajectory (previously 26). Tests include changing agency from zero to one. They measure sensitivity to the rubric, not confidence in the underlying interpretations.

Review before publishing:

* Lelouch and Suzaku share labels. Their positions differ substantially. Explain the conflict using their scenes.
* Shirley's plea for comfort scores neutral purpose. Maul's rescue alone cannot establish a fall. Both retain mixed trajectories under every single-scene omission. Their identity labels remain sensitive to scene selection.
* Dooku's mixed trajectory describes variation in the severity of recorded actions. It does not imply balanced motives. Yoda's identity is sensitive to including defensive force during Order 66.

## Migration batch 2

Avatar and Harry Potter add 54 decisions across nine characters, bringing the migration to 135 decisions for 21 characters. The formula is unchanged. Pilot scores for Zuko and Snape now live alongside their other decisions. Azula's mirror scene is retained as context with no personal weight because the scene does not establish a voluntary moral choice. This is an editorial judgment about the scene, not a general rule about distress.

The compass pools recorded moments. For Harry, Hermione and Ron, compute trajectories separately in `byMedium`. Each has four usable scenes in one medium and two in the other, below the three-scene minimum. V3 attributes [Ron defending Harry](https://www.hp-lexicon.org/source/the-harry-potter-novels/pa/pa17/) and [Rita in a jar](https://www.hp-lexicon.org/source/the-harry-potter-novels/gf/gf37/) to the books. The published v2 sources and stills remain unchanged.

* Zuko closes with three supportive decisions. Sustained recovery survives all ten single-scene omissions.
* Iroh starts at 17 and ends at 84. Withdrawal from the siege already scores 77, so the two opening choices do not establish a uniformly low baseline. Review how to describe early turning points before publishing.
* Snape has two supportive closing decisions. His classroom conduct scores 33, just above the dark cutoff of 30. Adding the Dark Mark changes the pilot identity from protective to mixed motives.
* Dumbledore's severe decisions account for 48% of impact, close to the 50% identity threshold. The plan spans several books, so the chronology is approximate.

Batch 2 has 11 identity changes in 744 single-step tests. Six trajectory changes occur in 492 trials for the six single histories. Six more occur in the 174 separate medium-specific trials, all in Harry's film sample. Omitted scenes are checked separately for the single histories.

## Initial full-history calibration

The original comparison covered the Joker (9), Palpatine (5), Lelouch (10 plus one calibration scene) and Anakin (10). Five other pilot profiles remain partial. Use the [official Star Wars sequence](https://www.starwars.com/news/star-wars-movies-and-series-guide) for Kenobi before Rebels. Pool Joker scenes once each only for descriptive statistics across adaptations, including both game routes. Never interpret the pooled set as one life. The three Nolan scenes also get their own check.

The test varies each rating one step at a time with impact fixed. It separately omits one scene at a time from complete histories and reverses all samples to check identity invariance. [Emperor Lelouch, R2 episode 22](https://www.anica.jp/anime/59/code-geass-hangyaku-no-lelouch-r2) supplies The hostage vote between Tomorrow and Zero Requiem. The rights violation is explicit. The peace motive is inferred. This replaces the synthetic interruption. Keep this extra decision in calibration until the ten-scene spotlight layout and indexed stills are addressed.

## Original pilot review (superseded)

The first pass covered 35 decisions from nine characters. The fixtures in `tools/calibration.mjs` are interpretations of existing scene descriptions. Flips count changes in pattern, not probabilities.

* Batman changes pattern in 11 of 59 trials near the 20-point range boundary. Snape changes in 3 of 56. Flag these labels for review before showing them to visitors.
* The Joker and Palpatine both reach (100, 0). The maximum rule prevents double counting but hides differences between cruelty and pursuit of power. Preserve their separate malice and self-interest readings.
* Lelouch and Anakin both show a final reversal. In this sample Lelouch's last act is scored separately from the regime that preceded it. Include the regime before drawing conclusions about his arc.
* Zuko shows sustained recovery. Test again with all earlier reversals included. Clark's sample covers rescues only.
* A neutral, harmless choice scores 75 on L. A high endpoint alone cannot establish repair. Review the actual ending choices before using moral language such as redemption.
