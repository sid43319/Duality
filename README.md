# Duality

A moral map of fiction's split souls. Duality follows the defining choices of 50 heroes, anti-heroes and villains from Code Geass, Star Wars, Avatar, Batman, Daredevil, Spider-Man, Harry Potter, Smallville, Classroom of the Elite and X-Men, then works out who each of them is from those choices. Every character has a self they show and a self they hide.

## The experience

- **Tier list** (`#/`): all 50 characters from pure good to monster. Below it, five of them on a full-screen poster. Drag the red seam between their two selves, then walk through their choices on the map below.
- **Map** (`#map`): the whole cast. Left to right is how much harm their choices do. Bottom to top is whether they act for themselves or for others.
- **Make yours** (`#yours`): sort everyone yourself, see where you and the site disagree, and share it as a link or a picture. A friend who opens the link can make their own and compare. Lists stay in the browser and in the link; nothing is sent anywhere.
- **What if?** (`#whatif/<id>`): change one big choice and see where the story goes. The new scenes are our guesses, rated on the same rubric as the real ones, and always marked as guesses.
- **Character** (`#/<id>`): who they are, what they are known for, what they would do, and their story on one line from best to worst.
- **Worlds** (`#worlds`, `#/world/<universe>`): ten worlds, each with its cast, how they are tied together or torn apart, and its own map.
- **Would they?** (`#would/<question>`): who would kill, betray, spare or lie, each answered with a real scene.
- **Versus** (`#versus/<a>/<b>`): any two characters side by side.
- **Rankings** (`#rankings`): six questions asked about everyone, each answered with the decision that put the top three there.
- **Model** (`#method`): how we judge, explained with one choice.
- **The test** (`#/quiz`): 15 scenes drawn from 50, from small choices to lives at stake. You get a tier and the character closest to you.

## How the model works

Every decision is rated on harm, benefit, self-interest, benevolence, malice, agency, necessity, awareness, sacrifice, rights and impact. `src/modelV3.ts` turns those into a position, an identity and a journey. The scores are never set by hand. The tier names are picked by hand, and `tools/check-roles.mjs` rejects any the scores do not allow. The rubric, the formulas and their limits are in [SCORING.md](SCORING.md). The ratings are editorial judgments, not facts or a survey.

Ratings live in `src/data/v3/`. The older `means`/`ends` numbers in `src/data/cast/` and `src/model.ts` belong to version 2. The site no longer shows them.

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
4. **Large scenes.** Name three signature scenes, with focal points, in `src/data/signature.json`.
5. **Version 3.** Add ratings for every decision in `src/data/v3/<universe>.ts` using [SCORING.md](SCORING.md), and a closing verdict in `src/data/v3/verdicts.ts`.
6. **Build the images.** From the repo root:
   ```powershell
   python tools/newchars.py   # portrait, round token and split-portrait crops into public/characters/
   python tools/stills.py     # moment stills, large scenes and universe backdrops into public/moments/ and public/backdrops/
   python tools/credits.py    # regenerates the sections of public/characters/CREDITS.md
   ```

Run `npm test` to check the scoring, relationships, verdicts, image coverage, page copy and quiz balance.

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

Vite + React + TypeScript. No UI or chart libraries; every drawing is hand-built SVG. The first single-file prototype is in `v1-prototype/`.
