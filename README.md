# Duality

A moral compass for fiction's split souls. Duality scores the defining moments of heroes, anti-heroes and villains from Code Geass, Star Wars, Avatar, Batman, Daredevil, Spider-Man, Harry Potter and Classroom of the Elite, then computes who each character is from those moments. Every character has a public face and a hidden mask, and the site shows how far apart the two are.

## The experience

- **Home** (`#/`): a moral map of the whole cast. Hands clean to dirty runs one way, selfless to selfish the other. Universes can be toggled (click) or isolated (double-click). Below it sit the rankings (most justified sinner, deepest split, most debated, most tragic) and an explanation of the model.
- **Character page** (`#/<id>`):
  - A split portrait, face self on the left and mask self on the right.
  - A moral fingerprint radar on six axes, with a one-sentence plain-English verdict.
  - A story trajectory with a card for each defining moment: the setup, the choice, a still, and the scores. Each card also shows how a utilitarian, a Kantian and a virtue ethicist would judge it.
  - An inset map showing where the character sits.
  - Closest souls: the characters whose fingerprints are most similar.
- **The test** (`#/quiz`): 12 scenes from 12 characters across all 8 universes. You stand where they stood and pick one of three roads; one is what they really did, revealed after you choose with the three judges' verdicts. At the end you get your archetype, a verdict, your bars, how often you matched canon, your dot on the map and your three closest characters. Scenes live in `src/data/quiz.ts` and point at moments by title.

## How the model works

Nothing about a character's overall morality is set by hand. Each character has a handful of defining **moments**, and each moment is scored on:

| Field | Meaning |
|---|---|
| `means` | How dirty the act was (0 clean hands … 100 blood on them) |
| `ends` | Who it served (0 only themselves … 100 entirely others) |
| `pressure` | How cornered they were (0 free choice … 100 no real choice) |
| `cost` | What it cost them personally |
| `impact` | How much the moment defines them (1–5, used as the weight) |
| `side` | Which self acted: the public `face` or the hidden `mask` |
| `util` / `duty` / `virtue` | Verdicts from consequentialism, Kantian duty ethics and virtue ethics (−2 … +2) |

`src/model.ts` turns those into each character's profile:

- **Position** on the compass: impact-weighted centre of their moments.
- **Duality**: distance between the centre of their `face` moments and their `mask` moments.
- **Justification**: for their dark acts only (`means ≥ 50`), how much was for others and how forced it was.
- **Justified sinner index**: √(overall darkness × justification). The headline ranking.
- **Tragedy**: forced choices times personal cost.
- **Debate**: how much the three schools of philosophy disagree, moment by moment.
- **Drift and archetype**: how far they move from the start of their story to the end (Redeemed, Fallen, Justified sinner, Guardian, Predator, Tragic villain, Drifter).

The **moral fingerprint** has six axes, each 0 to 100: Ruthlessness, Selflessness, Defensibility, Split, Tragedy and Contested. The **verdict** is a sentence generated from position, motive, drift and justification. **Closest souls** (`nearest`) ranks everyone else by the distance between fingerprints.

Change any number in the data and the whole site recalculates.

## The cast

Characters live in `src/data/characters.ts`, and any file in `src/data/new/` is merged in automatically. There are 25 characters.

- **Code Geass**: lelouch, suzaku, kallen, shirley
- **Star Wars**: anakin, palpatine, obiwan
- **Avatar**: zuko, azula, iroh, aang
- **Batman**: bruce, joker, harvey
- **Daredevil**: matt, frank, fisk
- **Spider-Man**: peter, eddie, norman, gwen
- **Harry Potter**: snape, dumbledore
- **Classroom of the Elite**: ayanokoji, kushida

## Adding a character

1. **Data.** Create `src/data/new/<id>.ts` exporting a `Character`. Build each moment with `m()` from `src/data/build.ts`: `m(title, when, side, [means, ends, pressure, cost, impact], [util, duty, virtue], setup, choice, question)`. Use an existing file such as `src/data/new/gwen.ts` as a template. The `universe` must be a key of `UNIVERSES`.
2. **Portrait.** Put the main image at `art-src/portraits/<id>.webp`. Optionally add `<id>-mask.webp` for the hidden self. Add `<id>.json` with measurements: `{"token": [cx, cy, side], "face": [cx, cy, fw], "mask": [cx, cy, fw]}`.
3. **Stills.** Save one 16:9-ish original per moment as `art-src/moments/<id>-<n>.webp`. Add an entry for each to a manifest json in the same folder (`file`, `wiki`, `source`, `shows`, `match`), as in `bat-dd.json`.
4. **Build the images.** From the repo root:
   ```powershell
   python tools/newchars.py   # portrait, round token and split-portrait crops into public/characters/
   python tools/stills.py     # moment stills and universe backdrops into public/moments/ and public/backdrops/
   python tools/credits.py    # regenerates the sections of public/characters/CREDITS.md
   ```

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

`npm run build` outputs a static site to `dist/`. On Vercel or Netlify, import the repo and keep the defaults (build `npm run build`, output `dist`).

## Stack

Vite + React + TypeScript. No UI or chart libraries; the map and radar are hand-built SVG. The first single-file prototype is in `v1-prototype/`.
