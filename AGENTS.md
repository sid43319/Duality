# Working on Duality (for AI coding agents and humans)

Duality is an unofficial, non-commercial fan site: a moral map of fictional characters, each split into the
self they show (the face) and the self they hide (the mask), scored from their defining moments.
Live at https://siddhant-duality.vercel.app, deployed by Vercel from `main`.

More than one AI tool works on this repo (Claude and ChatGPT/Codex). Git is the handoff.

## Handoff rules
- Before you start: `git pull` and read `git log --oneline -10`. Another tool may have changed things since you last looked.
- Only one tool edits at a time. Finish with a commit before switching tools; never leave half-done work uncommitted.
- Commit in small, described steps. Don't rewrite history on `main` (no force-push, no rebase of pushed commits).
- Pushing to `main` deploys the live site. Run the checks below first.

## Commands
- `npm install` once, `npm run dev` for http://localhost:5173
- `npm run build` (typecheck + production build) must pass
- `npm test` runs `tools/check-model.mjs`, `tools/check-data.mjs` (data rules, images, verdicts, quiz links) `tools/check-v3.mjs`, `tools/check-roles.mjs` (tier labels, profile copy) and `tools/check-quiz.mjs` (quiz balance). No errors allowed; read the warnings.

## Layout
- `src/data/cast/<id>.ts`: one file per character, auto-loaded. Add a character by adding a file.
- `src/data/characters.ts`: universes (`UNIVERSES`), sort order, `firstName`. `src/types.ts`: the data types.
- `src/data/build.ts`: `m(title, when, side, [means, ends, pressure, cost, impact], [util, duty, virtue], setup, choice, q, source?)`.
- `src/modelV3.ts` and `src/data/v3/`: the scoring the site shows. `histories.ts` is the entry point (`HISTORIES[id]`), `copy.ts` the plain words for each result, `verdicts.ts` the closing paragraph per character. Rubric and formulas: `SCORING.md`. No score is set by hand.
- `src/data/roles.ts`: the tier and one-line hook for everyone. Tiers are picked by hand, but `check-roles` rejects one the scores do not allow.
- `src/data/dossiers/`: the words on each character page. Every answer names a real scene by its exact title; leave a question out rather than guess. `more.ts` holds extra answers for `Would` and `Versus`. The second X-Men timeline has its own overrides.
- `src/model.ts`: the retired v2 model. Only `tools/check-model.mjs` and `tools/_pos.mjs` use it.
- `src/data/quiz.ts` and `src/data/quiz/`: one quiz scene per character, in three parts by how much is at stake. Scenes point at moments by exact title. A new character needs one. `src/lib/quiz.ts` deals 15 and picks the result; after changing either, run `node tools/check-quiz.mjs`, which plays thousands of times and fails if a result or a character stops coming up.
- `src/lib/tierlist.ts`: visitors' own tier lists (`#yours`, `Yours.tsx`). A shared link is one digit per character in the order of `ORDER`, so add new characters at the end of it and never reorder it.
- `src/data/whatIf.ts`: the `#whatif` stories (`WhatIf.tsx`). Three invented scenes replace everything from one real scene on, and the model scores them. Always show them as guesses, and give both `because` (from canon) and `doubt`.
- `src/App.tsx`: hash routes. One component and one stylesheet per page: Home (`Tiers`, `Poster`, `Atlas`, `Dilemma`, `edition.css`), `Worlds`, `Rankings`, `Method` with `Path`, `Quiz`. `Dossier` (the character page), `Would` and `Versus` share `quick.css`. `MoralMap` is shared. `base.css` holds colours, type, header and footer.
- `src/lib/art.ts`: every image address.
- `tools/`: Python (Pillow) image pipeline and Node checks. `art-src/`: original images (kept in git, not deployed). `public/`: served images.

## Data rules
- Canon accuracy first. A wrong fact is worse than a missing moment; leave out what you can't verify.
- Scales: means 0 clean .. 100 bloody; ends 0 for self .. 100 for others; pressure, cost 0..100; impact 1..5; util/duty/virtue -2..2. Score consistently with the existing cast.
- `side`: 'face' or 'mask'. `face` is the character's full, recognisable name and is what the site shows (e.g. 'Gwen Stacy', 'The Joker').
- Multi-version characters list `versions` and give every moment a `source` (e.g. 'The Dark Knight (2008)'). `spotlight: true` marks headline characters (8 to 10 moments); others have 5 to 6.
- Copy: title <= 4 words, setup <= 30, choice <= 25 (active voice), q <= 14. Plain English. No em dashes anywhere.
- Moment stills are matched by index (`moments/<id>-<n>`, 1-based). If you reorder or remove moments, redo the stills.

## Images
- Stills: originals in `art-src/moments/<id>-<n>.webp` plus a JSON manifest, then `python tools/stills.py`.
- Signature scenes: `src/data/signature.json` names each character's three large scenes and optional two-scene opening, with focal points in percent. `tools/stills.py` reads it and writes whole frames to `public/scenes/`.
- New character portraits: `art-src/portraits/<id>` image, mask image and `<id>.json` face measurements, then `python tools/newchars.py`. Check split-portrait alignment by looking at it.
- Version portraits: `public/characters/versions/<id>-<i>.webp` (480px square).
- After image changes run `python tools/credits.py` to regenerate `public/characters/CREDITS.md`.
- Never fan art, merchandise, cosplay, or images with big text.

## Design
Dark and cinematic. Fonts Anton (names and titles), Newsreader (questions) and Inter (body). One red seam runs through every page. Squared corners, no pills or card grids. Never enlarge a still past 1.5 times its size. Bone `#ece6dc` = the face/light side, red `#e11d2e` = the mask/dark side; each universe has its own accent colour. Hand-built SVG, no UI libraries, no new dependencies without a good reason. Must work at 1440, 1024 and 375 wide and respect reduced motion.
