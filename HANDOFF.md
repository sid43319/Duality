# Handoff: version 3 overhaul (Claude to Codex, 22 December 2026)

## Five new profiles ready for artwork

The local roster now has 46 characters and 325 story events. X-Men is still pending. This is a review build. Do not push.

Use the one-based order in each `src/data/cast/<id>.ts`. Each entry in `src/data/signature.json` reserves three large scenes. The centering values are temporary. Update the framing and opening as needed, then remove the character’s `pending` field when the artwork is complete. Until then, the UI uses initials and scene questions. Keep the ratings separate from the art pass.

| ID | Numbered moments | Suggested signature frames |
| --- | ---: | --- |
| voldemort | 8 | 2 framing Hagrid, 5 Godric’s Hollow, 8 Snape and Nagini |
| draco | 9 | 4 the necklace, 7 the tower, 8 Malfoy Manor |
| euphemia | 8 | 2 the hotel, 6 the school festival, 8 the ceremony |
| grievous | 8 | 1 the pod hunters, 4 Koth in captivity, 6 Dathomir |
| katara | 8 | 5 stopping Hama, 7 sparing Yon Rha, 8 healing Zuko |

Use book chronology for Draco and Voldemort, even where a film illustrates the moment. The original Code Geass TV continuity, 2008 Clone Wars series plus Episode III, and animated Avatar series supply the other timelines. Euphemia’s eighth event has no agency and appears only as context. Keep it in the image sequence.

Check `AGENTS.md` for the art commands, regenerate credits, and run `node tools/check-data.mjs --release` as well as the usual tests and build. The release check fails while any explicit art placeholders remain.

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

- **Pictures.** No correct frame was found for Gwen's "The graveside". "The prophecy" (Snape), "Hiring the assassin" (Zuko) and "The hostage vote" (Lelouch) have no picture. These are still small: `aang-1` to `3`, `iroh-1` to `3`, `zuko-3`, `zuko-4`. `kei-2` and `ron-5` show the right person and period, but not the exact moment.
- **Unconfirmed story details.** Gwen: "He saw your messages asking to talk" (Season 2, Ep. 13). Chloe: "In over her head" (Season 3, Ep. 7). Clark: telling Lana he loves her on red kryptonite (Season 2, Ep. 4).
- **The v2 model.** `src/model.ts` is no longer used by the site. `tools/check-model.mjs` and `tools/_pos.mjs` still use it. Remove all three together, and keep the check that every listed telling is used.
- **Not tested.** Real phones, screen readers, and browsers other than Chrome.
- **Map on phones.** Faces are about 43px including padding. Bigger ones would overlap.

## Next

1. Add the nine new characters. The steps are in README under "Adding a character", and now include v3 ratings, signature scenes and a verdict.
2. Set the version in `package.json` to 3.0.0 when releasing.
3. Push only after the owner says so.

If the dev server shows an old or broken page after edits, save the file again or restart it. It sometimes caches a half-saved file. `npm run build` and `npm run preview` show the real result.
