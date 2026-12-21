# Duality

A moral compass for fiction's split souls. Duality scores the defining moments of heroes, anti-heroes and villains from Code Geass, Star Wars, Avatar, Batman, Daredevil, Spider-Man, Harry Potter, Smallville and Classroom of the Elite, then computes who each character is from those moments. Every character has a public face and a hidden mask, and the site shows how far apart the two are.

## The experience

The homepage features 13 spotlight profiles. On a profile, scroll through the choices to follow the running verdict. Exclude an individual moment or isolate one adaptation to recompute the profile. These edits only affect that visit. Mixed adaptations are comparisons across tellings, not a single canon timeline.

Open Worlds (`#/worlds`) to explore the nine relationship webs. Pick a portrait or a connection to see its explanation. Web data lives in `src/data/webs.ts`.


- **Home** (`#/`): a moral map of the whole cast. Hands clean to dirty runs one way, selfless to selfish the other. Universes can be toggled (click) or isolated (double-click). Switch between the weighted average and the first or last selected choice. Open the panel below the map to inspect the inputs, followed by six rankings and the scoring guide.
- **Character page** (`#/<id>`):
  - A split portrait, face self on the left and mask self on the right.
  - A moral fingerprint radar on six axes, with a one-sentence plain-English verdict.
  - A story trajectory with a card for each defining moment: the setup, the choice, a still, and the scores. Each card also shows three editorial readings of outcomes, duties and character.
  - An inset map showing where the character sits.
  - Closest souls: the characters whose fingerprints are most similar.
- **The test** (`#/quiz`): 12 scenes from 12 characters across eight of the nine universes. You stand where they stood and pick one of three roads; one is what they really did, revealed after you choose with the three judges' verdicts. At the end you get your archetype, a verdict, your bars, how often you matched canon, your dot on the map and your three closest characters. Scenes live in `src/data/quiz.ts` and point at moments by title.

## How the model works

The compass describes methods and intended beneficiaries. It does not settle whether a choice was right. The separate readings draw on [consequentialism](https://plato.stanford.edu/entries/consequentialism/), [deontological ethics](https://plato.stanford.edu/entries/ethics-deontological/) and [virtue ethics](https://plato.stanford.edu/entries/ethics-virtue/). These traditions motivate the questions. The numbers and equal treatment of the three lenses are design judgments, not a validated scale or a survey of fans. Moment selection matters, especially for characters with short histories.

Nothing about a character's overall morality is set by hand. Each character has a handful of defining **moments**, and each moment is scored on:

| Field | Meaning |
|---|---|
| `means` | How dirty the act was (0 clean hands … 100 blood on them) |
| `ends` | Who it served (0 only themselves … 100 entirely others) |
| `pressure` | How cornered they were (0 free choice … 100 no real choice) |
| `cost` | What it cost them personally |
| `impact` | How much the moment defines them (1–5, used as the weight) |
| `side` | Which self acted: the public `face` or the hidden `mask` |
| `util` / `duty` / `virtue` | Editorial ratings for outcomes, duties and character (−2 … +2) |

`src/model.ts` turns those into each character's profile:

- **Position** on the compass: impact-weighted centre of their moments.
- **Duality**: distance between the centre of their `face` moments and their `mask` moments.
- **Justification**: for their dark acts only (`means ≥ 50`), how much was for others and how forced it was.
- **Justified sinner index**: √(overall darkness × justification).
- **Tragedy**: 55% personal cost and 45% pressure, weighted by importance.
- **Moral tension** measures variation across the three editorial ratings of each selected choice. It is 50 times the population standard deviation of all ratings, giving each lens equal weight and each scene its impact weight. The maximum standard deviation on −2 to +2 is 2. The two parts shown on the profile are the root mean square of the within-scene standard deviations and the standard deviation of the scene means, both scaled by 50. Their squares sum to the squared total. Iroh illustrates why both matter. All three readings agree within each scene, yet the siege and his forgiveness of Zuko receive very different judgments.
- **Drifters** have both means and ends below 50. Individual moments can qualify even if no whole-story average does. Portrait spacing preserves each side of the axes. The separate narrative archetype can also reflect change over time.
- **Drift and archetype**: how far they move from the start of their story to the end (Redeemed, Fallen, Dirty hands, Guardian, Predator, Tragic villain, Drifter).

The **moral fingerprint** has six axes, each 0 to 100: Ruthlessness, Selflessness, Defensibility, Split, Tragedy and Moral tension. The **verdict** is a sentence generated from position, motive, drift and justification. **Closest souls** (`nearest`) ranks everyone else by the distance between fingerprints.

Change any number in the data and the whole site recalculates.

## The cast

Characters live in `src/data/characters.ts`, and any file in `src/data/cast/` is merged in automatically. There are 41 characters.

- **Code Geass**: lelouch, suzaku, kallen, shirley
- **Star Wars**: anakin, palpatine, obiwan, maul, mace, dooku, luke, yoda
- **Avatar**: zuko, azula, iroh, aang
- **Batman**: bruce, joker, harvey
- **Daredevil**: matt, frank, fisk
- **Spider-Man**: peter, eddie, norman, gwen
- **Harry Potter**: snape, dumbledore, harry, hermione, ron
- **Classroom of the Elite**: ayanokoji, kushida, horikita, kei, ichinose
- **Smallville**: clark, lex, jonathan, chloe, lana

## Adding a character

1. **Data.** Create `src/data/cast/<id>.ts` exporting a `Character`. Build each moment with `m()` from `src/data/build.ts`: `m(title, when, side, [means, ends, pressure, cost, impact], [util, duty, virtue], setup, choice, question, source?)`. Use an existing file such as `src/data/cast/gwen.ts` as a template. The `universe` must be a key of `UNIVERSES`.
2. **Portrait.** Put the main image at `art-src/portraits/<id>.webp`. Optionally add `<id>-mask.webp` for the hidden self. Add `<id>.json` with measurements: `{"token": [cx, cy, side], "face": [cx, cy, fw], "mask": [cx, cy, fw]}`.
3. **Stills.** Save one 16:9-ish original per moment as `art-src/moments/<id>-<n>.webp`. Add an entry for each to a manifest json in the same folder (`file`, `wiki`, `source`, `shows`, `match`), as in `bat-dd.json`.
4. **Build the images.** From the repo root:
   ```powershell
   python tools/newchars.py   # portrait, round token and split-portrait crops into public/characters/
   python tools/stills.py     # moment stills and universe backdrops into public/moments/ and public/backdrops/
   python tools/credits.py    # regenerates the sections of public/characters/CREDITS.md
   ```

Run `npm test` to check model invariants, version selection, moment exclusions, relationships, image coverage and quiz links. Use `node tools/_pos.mjs` for a quick view of cast positions.

## Image pipeline and credits

Originals stay in `art-src/` and are not deployed: `moments/`, `backdrops/`, `portraits/`, and the older `<id>-face.webp` / `<id>-mask.webp` alternates. Only the processed output in `public/` ships: `characters/` (portraits), `characters/face/` (round tokens), `characters/hero/` (aligned split-portrait halves), `moments/` and `backdrops/`.

| Tool | What it does |
|---|---|
| `tools/newchars.py` | Builds portrait, token and hero crops from `art-src/portraits/` |
| `tools/hero.py` | Builds aligned split-portrait crops for the original cast, using the extra images in `art-src/` |
| `tools/crop_faces.py` | Square face-centred token crops for the original cast |
| `tools/stills.py` | Resizes moment stills and backdrops to web size |
| `tools/credits.py` | Regenerates the credits file from the manifests |
| `tools/fdimg.py`, `tools/pageimgs.py` | Helpers for searching fandom wikis for candidate images |

Sources for every image are listed in `public/characters/CREDITS.md`.

This is an unofficial, non-commercial fan project. Characters and images belong to their creators and owners. Official art is copyrighted, so think about that before deploying publicly.

## Run it

```powershell
npm install
npm run dev
```

## Build and deploy

`npm run build` outputs a static site to `dist/`. Import the main branch on Vercel with the Vite preset, or create a Static Site on Render with build command `npm ci && npm run build` and publish directory `dist`. Hash routes need no rewrite rules. Run `npm test` to check the model.

## Stack

Vite + React + TypeScript. No UI or chart libraries; the map and radar are hand-built SVG. The first single-file prototype is in `v1-prototype/`.
