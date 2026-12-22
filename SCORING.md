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
* Purpose Y = 50 (1 + benevolence - adverse). Adverse = 0.75 max(self-interest, malice) + 0.25 min(self-interest, malice). The stronger motive dominates while the second can still move the score. This editorial split gives either motive alone less weight than both together. It treats swapping the two motives symmetrically. Always retain the separate weighted averages to tell cruelty from pursuit of power.
* Report the impact share with X >= 75 and benevolence >= 75. This measures the coexistence of severe conduct and protective intent. It awards no credit for successful outcomes.
* Culpability C = X × agency × awareness × (1 - 0.75 necessity). Necessity mitigates without erasing the event. The 75% cap is an editorial choice.
* Responsibility-adjusted reading L = (100 - C + Y) / 2. Use this for change over time only. The visible path uses X and Y. A high L alone cannot establish virtue.
* Position = separate weighted means of X and Y. Report benefit, sacrifice and the other inputs separately. Benefit cannot cancel harm, and sacrifice buys no credit. Retain the three independent editorial ethical lenses. Never feed those judgments back into the coordinates.
* Range = max L minus min L. Variability = sqrt(sum(w (L - mean L)^2) / sum(w)). Compass span = greatest pairwise XY distance / sqrt(2). Dark exposure = share of eligible weight with L <= 30. It measures the sample, not time spent in darkness.

## Moral identity

Identity describes recurring choices in the sample, independent of order. It never uses the ending or feeds back into placement. Require three eligible decisions. Average each motive with impact weights both overall and within severe conduct (X >= 75). This keeps kindness elsewhere from recasting a harmful act as protective.

If at least two severe decisions account for at least half the weight, use only their motives. Apply the first matching rule on a 0 to 100 scale.

1. Malice >= 60 gives deliberate cruelty.
2. Benevolence >= 50 gives protective aims, harmful means.
3. Self-interest >= 75 and at least 50 points above malice gives instrumental harm.
4. Self-interest >= 60 gives harm driven by self-interest.
5. Otherwise use mixed motives behind harm.

For the remaining profiles, use overall motives. Benevolence >= 75 with malice < 25 gives protective. Self-interest >= 75 with benevolence < 25 gives self-interested. Otherwise use mixed motives. These cutoffs and rule order are editorial hypotheses. Check sensitivity before publishing labels. Pooled identities summarize the sampled versions only.

## Journey

Require at least three voluntary decisions. Find the largest drop from an earlier high to a later low. Keep the earliest tied pair. Recovery is final L minus that low. Divide by the drop only for drops of at least 30. Values above 100% are possible.

Label a dark ending persistently dark if at least 75% of impact is dark and no reading reaches 65. This avoids extrapolating a decline from an unusually mild opening. Report the longest uninterrupted run of dark decisions separately.

For a drop of at least 30 from >= 65 to <= 30, count consecutive closing readings >= 65 with benevolence >= 50. Two or more indicate sustained recovery. One indicates a final reversal, even if the act is heroic. A dark ending with two consecutive dark choices indicates a sustained fall. Otherwise report an unresolved fall. Without that drop, report low variation for range < 20, then rising or declining for endpoint shifts of at least 25, otherwise mixed. These describe evidence, not forgiveness. Never infer a completed redemption from one scene.

Review with the full chronology before publication. Check sensitivity to adjacent scores, omissions and threshold crossings. A short sample can hide reversals. Keep the calibration cases outside production until reviewed.

## Migration batch 1

The typed [v3 profiles](src/data/v3/index.ts) cover the four current Code Geass and eight Star Wars characters. The app still presents v2 scores until the other universes are ready. Each row uses the title as a key, retains the original impact and still index, and documents the editorial reading. Call `profileV3(character)` for the complete timeline and summary. Unmigrated universes return null. Keep compelled events in the timeline and omit them from personal aggregates. Suzaku's F.L.E.I.J.A. entry scores the compelled firing alone.

Run `npm run test:v3` to regenerate the comparison. This batch covers 80 illustrated decisions and one extra scene. Of 1,119 single-step rating changes, 5 changed identity and 26 changed trajectory. Tests include changing agency from zero to one. They measure sensitivity to the rubric, not confidence in the underlying interpretations.

Review before publishing:

* Lelouch and Suzaku share labels. Their positions differ substantially. Explain the conflict using their scenes.
* Shirley's opening plea for comfort drives her rising label. Consider whether a moment of grief is adequate evidence for a starting moral baseline.
* Maul's unresolved fall depends on the rescue and betrayal. Omitting either changes the label. One high scene can trigger a fall even in an otherwise dark history.
* Dooku's mixed trajectory describes variation in the severity of recorded actions. It does not imply balanced motives. Yoda's identity is sensitive to including defensive force during Order 66.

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
