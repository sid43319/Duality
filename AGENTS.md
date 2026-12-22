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
- `npm test` runs `tools/check-model.mjs` (model invariants) and `tools/check-data.mjs` (data rules, images, quiz links). No errors allowed; read the warnings.

## Layout
- `src/data/cast/<id>.ts`: one file per character, auto-loaded. Add a character by adding a file.
- `src/data/characters.ts`: universes (`UNIVERSES`), sort order, `firstName`. `src/types.ts`: the data types.
- `src/data/build.ts`: `m(title, when, side, [means, ends, pressure, cost, impact], [util, duty, virtue], setup, choice, q, source?)`.
- `src/model.ts`: everything computed from moments (position, archetype, fingerprint traits, `level()` words, `tierOf()` tiers, verdict, nearest). Nothing about a character's morality is set by hand.
- `src/data/quiz.ts`: quiz scenes point at moments by exact title.
- `src/components/`, `src/styles/`: UI. Hash routes in `src/App.tsx`.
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
Dark and cinematic. Fonts Anton (display) and Inter (body). Bone `#ece6dc` = the face/light side, red `#e11d2e` = the mask/dark side; each universe has its own accent colour. Hand-built SVG, no UI libraries, no new dependencies without a good reason. Must work at 1440, 1024 and 375 wide and respect reduced motion.
