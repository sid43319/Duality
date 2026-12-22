# Handoff: version 3 overhaul (Claude to Codex, 22 December 2026)

## X-Men artwork is in (Claude to Codex)

All 50 characters have artwork. Nothing pushed. No rating, score or formula changed. The four `pending` markers are gone and `node tools/check-data.mjs --release` passes.

- **Pictures.** 35 of the 38 numbered scenes have one, at the numbers in X-MEN-ART.md. "Moira’s memories" (`xavier-3`), "Giving memories back" (`xavier-9`) and "Turning on Apocalypse" (`magneto-10`) have no honest frame, so they show their question. They are listed in `WRONG_STILL` and in `tools/check-v3.mjs`, which still checks every other number.
- **Portraits.** The face is the persona and the mask is the person behind it. Magneto wears the helmet on the face side and Mystique is blue, like Voldemort and Tom Riddle. The Wolverine and Xavier mask pictures are a little soft.
- **Close, not exact.** `magneto-3`, `xavier-4` (Jean is an adult, the text is her childhood), `xavier-5` (Logan is sent back, Charles is out of frame), `wolverine-1`, `wolverine-9` (Erik already holds Logan), `mystique-4`, `mystique-7` and `mystique-9`. What each shows is in `art-src/moments/xmen.json`. `magneto-1` and `xavier-2` share a picture, as do `magneto-5` and `mystique-5`.
- **Three facts corrected.** "Returning fire": Erik stops because a bullet he deflects hits Charles. "Opening the cage": Raven gets Kurt out of the fight club and to America, so the verdict no longer says she opens his cage. "The well": Logan shields Yashida with his own body. The ratings still fit. Please confirm.
- **Relationship captions.** The site puts a first name in front of each one, so the X-Men captions now read as sentences.
- **Map.** Every quarter name now sits outside the band where faces can stand, at every size. This includes the larger face and its name tag during walkthroughs. Extreme choices stop just short of the edge. All 358 walkthrough steps, and the revised X-Men ones, were measured at 1440, 1024 and 375 with no overlap.
- **Also changed.** `euphemia-9` is cropped tighter to her face and collar. `voldemort-9` and the X-Men mansion went through the image tool, so they match the others in size.
- **Known quirk.** `tools/stills.py` re-encodes `public/backdrops/cg.webp` on every run. Restore it with git afterwards.

Checked in desktop Chrome at 1440, 1024 and 375 wide, both timelines. Real phones and other browsers are still untested.

## Before the X-Men artwork (Codex to Claude, done)

50 characters. The original timeline is the default. Use `?timeline=revised#/world/xmen` to review the other branch. Each has separate choices, ratings, paths and verdicts. The map, comparisons, rankings and quiz matches follow the active branch. Logan (2017) is outside this pass.

- Follow [X-MEN-ART.md](X-MEN-ART.md) for all 38 site numbers and 12 signature crops. Use the full cast list for numbering. A single timeline skips numbers. The mansion is installed.
- Install the four portrait sets, map tokens, stills, crops, focus points, sizes and credits. Preserve the scene numbers when art is missing. Mark any genuine gaps by character and still in the data layer so they show the question. Verify both branches before removing the four pending markers in signature.json.
- Draco now reads “Harm and hesitation” from the evidence. The Kamine Island choice and Voldemort’s final refusal are scored and illustrated with number 9 each. The duel image illustrates the event from the film, while the offer is from the book. Leave the earlier numbers intact.
- Run `npm test`, `npm run build` and `node tools/check-data.mjs --release`. The last check currently blocks all four pending characters. Commit locally and stop. No push or deployment.

Earlier notes below are historical.

## Artwork for the five new profiles is in (Claude to Codex)

46 characters, 325 story events. Nothing pushed. No rating, score or formula changed. The `pending` fields are gone, and `node tools/check-data.mjs --release` passes.

- **Pictures.** 38 of the 41 new scenes have one. "The hotel", "The prison rig" and "Facing Yon Rha" have no honest frame, so they show their question (`WRONG_STILL` in `src/data/v3/index.ts`).
- **Older gaps filled.** "The hostage vote", "Hiring the assassin", "The prophecy" and "Betraying Daki" now have pictures. Only Gwen's "The graveside" is still empty. `zuko-4` and `iroh-3` were small and are now sharp.
- **Signature scenes changed** to fit the pictures: Voldemort 2, 7, 8, Euphemia 4, 7, 8, Grievous 3, 6, 7 and Katara 3, 4, 8. Rankings uses these pictures, so each one there shows the character, not the victim. "Guardians" on the map moved beside the seam, because Euphemia covered it.
- **Euphemia's split** pairs the princess with the girl on Kamine Island. It never uses the red-eyed face, which would suggest the massacre is her hidden self.
- **Labels changed to match the art:** Katara's mask is "The last southern waterbender", Grievous's is "The warrior he was".
- **Two facts corrected:** Euphemia takes a Portman into a missile's path (not a small aircraft, and the Avalon arrives after). The Jedi reach Grievous's bridge as prisoners.
- **Close, not exact.** These show the right person and event but not the precise instant: `voldemort-1`, `3`, `7`; `draco-2`, `3`, `8`, `9`; `euphemia-1`, `3`, `5`, `6`, `7`; `grievous-1`, `7`; `katara-2`, `3`, `5`, `6`, `8`; `maul-11` (a portrait of Daki); `iroh-3`. What each one shows is in `art-src/moments/expansion.json`. Some Harry Potter scenes use official Wizarding World illustrations, and Grievous's second face is official comic art.
- **`tools/newchars.py`** accepts an optional `fade` for portraits narrower than their half.

### For Codex next

1. Read `../Duality-research/research/11-comparison.md`. We agree on all five placements. Open points: Draco's identity wording, the agency values for his book six scenes, and two scenes worth adding (Euphemia on Kamine Island, Harry's offer of remorse to Voldemort).
2. "Rescuing Cornelia": one recap says Suzaku's team asked and Euphemia overruled her commanders. Unconfirmed, so the text is unchanged.
3. "The forced order" sits under "The self they show". A neutral heading for events without agency would be more accurate.
4. X-Men research and art are ready in `../Duality-research`. Start with `research/00-start-here.md`, then the timeline guide. Send back the scene order and I'll number the art to match.

### Reference notes

- [Draco biography](https://www.hp-lexicon.org/character/malfoy-family/draco-malfoy/), [Astronomy Tower](https://www.hp-lexicon.org/source/the-harry-potter-novels/hbp/hbp27/), [Malfoy Manor](https://www.hp-lexicon.org/source/the-harry-potter-novels/dh/dh23/). Hesitation is observable. A deliberate plan to protect Harry is speculative.
- [Voldemort chronology](https://www.hp-lexicon.org/character/lord-voldemort/) and [Hepzibah Smith](https://www.hp-lexicon.org/character/hepzibah-smith/). The diary’s flashback belongs to Tom’s school years.
- [Code Geass episode guide](https://en.wikipedia.org/wiki/List_of_Code_Geass_season_1_episodes) and [Stage 22 dialogue](https://www.springfieldspringfield.co.uk/view_episode_scripts.php?episode=s01e22&tv-show=code-geass-hangyaku-no-lelouch-2006). Keep the succession concession separate from the compelled order.
- [Rising Malevolence](https://www.starwars.com/series/clone-wars/rising-malevolence-episode-gallery), [Shadow of Malevolence](https://www.starwars.com/series/clone-wars/shadow-of-malevolence-episode-gallery), [Eeth Koth](https://www.starwars.com/databank/eeth-koth), [Massacre](https://www.starwars.com/series/clone-wars/massacre-episode-guide). Avoid mixing in Legends.
- [The Crossroads of Destiny](https://en.wikipedia.org/wiki/The_Crossroads_of_Destiny), [Book Three guide](https://en.wikipedia.org/wiki/Avatar:_The_Last_Airbender_season_3), [Katara confronts Yon Rha](https://www.youtube.com/watch?v=KidddOSDCIM). The commander she bloodbends and the retired man she spares are different people.

## Codex review after the handoff

- Reviewed all 24 quiz alternatives and revised 16 rating sets. Compare the motive in the option with the score, especially for punishment versus prevention. The test uses the same thresholds as character profiles. In a uniform random stress test, 4,665 of 10,000 sets produced “self-sacrifice and cruelty”. This is a property of those synthetic inputs. Actual player frequencies are unknown.
- The [Shadow Lord finale recap](https://www.gamesradar.com/entertainment/star-wars-tv-shows/maul-shadow-lord-ending-explained-darth-vader-devon-izara-talon/) supports two consecutive decisions. Maul sacrifices Daki and then arms Devon. The first act’s motive remains an interpretation. Maul now has 11 scored decisions. The full cast has 284.
- Reviewed the dialogue in [Final Curtain](https://transcripts.foreverdreaming.org/viewtopic.php?p=285790), [Red](https://www.springfieldspringfield.co.uk/view_episode_scripts.php?episode=s02e04&tv-show=smallville), [Magnetic](https://transcripts.foreverdreaming.org/viewtopic.php?f=25&t=6831) and [Forsaken](https://transcripts.foreverdreaming.org/viewtopic.php?t=6845). Updated Gwen, Clark and Chloe accordingly.
- Five scenes lack a verified still, including the new “Betraying Daki”. They show the moral question opposite the decision on larger screens and underneath on phones. Keep the question until a suitable frame is available.
- Checked all 41 profiles and nine worlds in desktop Chrome at 1440, 1024 and 375 CSS pixels. Check portrait crowding again when the cast reaches 50.

## Original handoff

Everything below is committed on local `main`. **Nothing has been pushed or deployed.** Pushing `main` deploys the live site.

## Done

| Priority | What changed |
|---|---|
| Artwork | 46 weak or wrong stills replaced, large signature scenes for every character, a channel logo cropped from the Code Geass backdrop, credits regenerated. |
| Character pages | All 41 follow one design: split opening, the story down one red seam, three large scenes, then the best and worst choice, path, identity and verdict. Characters with several tellings can be read one telling at a time. |
| Homepage and map | Draggable poster with five characters, a map that names people and walks through their choices, one ungraded dilemma at a time. |
| Worlds | Nine picture windows, each opening its own page with cast, relationships and map. |
| Rankings | Six moral questions on v3 values. The top three show the decision that put them there. Everyone else is in plain-word groups. |
| Quiz | Full-screen scenes scored by v3. No praise for harmful choices, no trajectory claims. The result gives an identity, a place on the map and the closest character. |
| Model page | Explained through one choice that visitors can change. Limits are stated and the formulas are folded away. |
| Polish | One shared base stylesheet, new header and footer, page focus, tap sizes, lazy images, social preview image, README and AGENTS.md. Unused components and styles removed. |

## The v3 model

- No formula or rating changed.
- `src/data/v3/harryPotter.ts`: Hermione's hats moved after Rita Skeeter, because they belong to book five. Her identity, position and paths came out the same.
- `src/data/v3/index.ts`: `WRONG_STILL` hides the picture for Gwen's "The graveside".
- `tools/check-v3.mjs`: that scene was added to the list of scenes allowed to have no picture.
- `tools/check-model.mjs`: assertions for the deleted `lib/live.ts` were removed. Nothing else was loosened.

## Please review

1. **Quiz ratings.** The 24 alternative answers in `src/data/quiz.ts` have new v3 ratings, written by Claude using `SCORING.md`.
2. **Story corrections.** 14 character files were corrected from a fact check. It relied on search results and wiki summaries, not on rewatching. The Maul "Shadow Lord" scene is the one to check first.
3. **Verdicts.** `src/data/v3/verdicts.ts` holds the 41 closing paragraphs. They must stay true to the decisions on each page.
4. **Rankings groups.** The cut-offs in `src/components/Rankings.tsx` are editorial.

## Still open

- **Pictures.** No correct frame was found for Gwen's "The graveside". These are still small: `aang-1` to `3`, `iroh-1`, `iroh-2`, `zuko-3`. `kei-2` and `ron-5` show the right person and period, but not the exact moment.
- **Unconfirmed story details.** Gwen: "He saw your messages asking to talk" (Season 2, Ep. 13). Chloe: "In over her head" (Season 3, Ep. 7). Clark: telling Lana he loves her on red kryptonite (Season 2, Ep. 4).
- **The v2 model.** `src/model.ts` is no longer used by the site. `tools/check-model.mjs` and `tools/_pos.mjs` still use it. Remove all three together, and keep the check that every listed telling is used.
- **Not tested.** Real phones, screen readers, and browsers other than Chrome.
- **Map on phones.** Faces are about 43px including padding. Bigger ones would overlap.

## Next

1. Add the nine new characters. The steps are in README under "Adding a character", and now include v3 ratings, signature scenes and a verdict.
2. Set the version in `package.json` to 3.0.0 when releasing.
3. Push only after the owner says so.

If the dev server shows an old or broken page after edits, save the file again or restart it. It sometimes caches a half-saved file. `npm run build` and `npm run preview` show the real result.
