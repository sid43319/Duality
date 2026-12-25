/**
 * Checks every character file and its art before a merge or deploy.
 *   node tools/check-data.mjs          (or: npm run check:data)
 * Errors (exit code 1): broken data that would mislead or crash the site.
 * Warnings: house-style slips and missing or stale images; the site still works without them.
 */
import fs from 'node:fs';
import path from 'node:path';
import { createServer } from 'vite';

const ROOT = path.resolve(import.meta.dirname, '..');
const PUB = path.join(ROOT, 'public');
const EXTS = ['webp', 'jpg', 'png'];
const has = (rel) => EXTS.some((e) => fs.existsSync(path.join(PUB, `${rel}.${e}`)));
const words = (s) => s.trim().split(/\s+/).filter(Boolean).length;

const server = await createServer({ server: { middlewareMode: true, hmr: false }, cacheDir: 'node_modules/.vite-check', optimizeDeps: { noDiscovery: true }, appType: 'custom', logLevel: 'error' });
const errors = [];
const warns = [];
try {
  const { CHARACTERS, UNIVERSES } = await server.ssrLoadModule('/src/data/characters.ts');
  const { profileV3 } = await server.ssrLoadModule('/src/data/v3/index.ts');
  const signature = JSON.parse(fs.readFileSync(path.join(ROOT, 'src/data/signature.json'), 'utf8'));
  const { VERDICTS, REVISED } = await server.ssrLoadModule('/src/data/v3/verdicts.ts');
  const { SCENARIOS } = await server.ssrLoadModule('/src/data/quiz.ts');
  const { decision, summarize } = await server.ssrLoadModule('/src/modelV3.ts');
  const castFiles = fs.readdirSync(path.join(ROOT, 'src/data/cast')).filter((f) => f.endsWith('.ts')).map((f) => f.slice(0, -3));
  const ids = new Set();

  for (const c of CHARACTERS) {
    const who = c.id;
    const err = (msg) => errors.push(`${who}: ${msg}`);
    const warn = (msg) => warns.push(`${who}: ${msg}`);

    if (ids.has(c.id)) err('duplicate id');
    ids.add(c.id);
    if (!castFiles.includes(c.id)) warn(`file name should be src/data/cast/${c.id}.ts`);
    if (!UNIVERSES[c.universe]) err(`unknown universe '${c.universe}'`);
    for (const k of ['face', 'mask', 'intro', 'question', 'wound']) if (!c[k]?.trim()) err(`missing ${k}`);

    if (!VERDICTS[c.id]) err('no closing verdict in src/data/v3/verdicts.ts');
    else if (words(VERDICTS[c.id]) > 60) warn(`verdict ${words(VERDICTS[c.id])} words (max 60)`);
    if (c.universe === 'xmen' && (!REVISED[c.id] || words(REVISED[c.id]) > 60)) err('missing or long revised verdict');

    const n = c.moments.length;
    if (n === 0) err('no moments');
    else if ((c.spotlight || c.extended) && (n < 8 || n > 10)) warn(`extended profile has ${n} moments (aim for 8 to 10)`);
    else if (!c.spotlight && !c.extended && (n < 5 || n > 7)) warn(`${n} moments (aim for 5 to 6)`);

    const texts = [c.face, c.mask, c.intro, c.question, c.wound, VERDICTS[c.id] ?? '', REVISED[c.id] ?? ''];
    c.moments.forEach((m, i) => {
      const at = `moment ${i + 1} '${m.title}'`;
      for (const [k, lo, hi] of [['means', 0, 100], ['ends', 0, 100], ['pressure', 0, 100], ['cost', 0, 100], ['impact', 1, 5], ['util', -2, 2], ['duty', -2, 2], ['virtue', -2, 2]]) {
        if (typeof m[k] !== 'number' || m[k] < lo || m[k] > hi) err(`${at}: ${k}=${m[k]} outside ${lo}..${hi}`);
      }
      if (!['face', 'mask'].includes(m.side)) err(`${at}: side must be 'face' or 'mask'`);
      if (c.versions?.length && !m.source) err(`${at}: multi-version character, but no source`);
      if (m.source && c.versions?.length && !c.versions.includes(m.source)) err(`${at}: source '${m.source}' is not in versions`);
      if (words(m.title) > 4) warn(`${at}: title over 4 words`);
      if (words(m.setup) > 30) warn(`${at}: setup ${words(m.setup)} words (max 30)`);
      if (words(m.choice) > 25) warn(`${at}: choice ${words(m.choice)} words (max 25)`);
      if (words(m.q) > 14) warn(`${at}: question ${words(m.q)} words (max 14)`);
      texts.push(m.title, m.when, m.setup, m.choice, m.q, m.source ?? '');
    });
    if (texts.some((t) => t.includes('\u2014'))) err('contains an em dash');
    if (c.versions?.length && !c.moments.some((m) => m.source)) err('has versions but no moment names a source');

    // Art. Missing art falls back to initials or the main portrait, so these are warnings.
    if (!has(`characters/${c.id}`)) warn('no main portrait (public/characters)');
    if (!has(`characters/face/${c.id}`)) warn('no map token (public/characters/face)');
    if (!has(`characters/hero/${c.id}-face`) || !has(`characters/hero/${c.id}-mask`)) warn('no split portrait (public/characters/hero)');
    const missing = c.moments.map((_, i) => i + 1).filter((i) => !has(`moments/${c.id}-${i}`));
    if (missing.length) warn(`no still for moment ${missing.join(', ')}`);
    const stills = [...profileV3(c).timeline, ...(c.universe === 'xmen' ? profileV3(c, 'revised').timeline : [])]
      .map(({ scene }) => scene.still);
    const pending = signature[c.id]?.pending;
    if (pending) {
      if (!/^[A-Z]{2}$/.test(pending)) err('invalid temporary initials');
      if (process.argv.includes('--release')) err('artwork still pending');
    }
    for (const [k] of signature[c.id]?.scenes ?? []) {
      if (!stills.includes(k)) err(`signature scene ${k} is not in the v3 timeline`);
      if (!has(`scenes/${c.id}-${k}`)) (pending ? warn : err)(`no large still for signature scene ${k} (run tools/stills.py)`);
    }
    if (signature[c.id]?.scenes.length !== 3) err('needs three signature scenes (src/data/signature.json)');
    for (let i = n + 1; has(`moments/${c.id}-${i}`); i++) if (!stills.includes(i)) warn(`stale still moments/${c.id}-${i} (only ${n} moments)`);
    (c.versions ?? []).forEach((v, i) => { if (!has(`characters/versions/${c.id}-${i + 1}`)) warn(`no portrait for version ${i + 1} '${v}'`); });
  }

  const { WEBS } = await server.ssrLoadModule('/src/data/webs.ts');
  for (const u of Object.keys(UNIVERSES)) {
    const cast = new Set(CHARACTERS.filter(c => c.universe === u).map(c => c.id));
    if (!has('backdrops/' + u)) warns.push(u + ': missing backdrop');
    for (const { a, b } of WEBS[u].ties) {
      if (a === b || !cast.has(a) || !cast.has(b)) errors.push(u + ': invalid relationship ' + a + ' / ' + b);
    }
  }

  const rounds = [];
  for (const s of SCENARIOS) {
    const c = CHARACTERS.find((x) => x.id === s.id);
    const step = c && profileV3(c).timeline.find(t => t.scene.title === s.moment);
    const key = 'quiz: ' + s.id + ' / ' + s.moment;
    if (!step) { errors.push(key + ' missing from v3'); continue; }
    for (const n of s.art ?? [step.scene.still]) {
      if (!n || !has('moments/' + s.id + '-' + n)) (signature[s.id]?.pending ? warns : errors).push(key + ' missing image ' + n);
    }
    if (new Set([s.canon, ...s.alts].map(o => o.text.trim())).size !== 3) errors.push(key + ' needs three distinct answers');
    const alternatives = s.alts.map(o => decision(o.ratings, step.scene.impact));
    if (s.alts.some(o => o.ratings[5] !== step.ratings[5])) errors.push(key + ' changes agency within the same situation');
    rounds.push([step.reading, ...alternatives]);
  }
  // Exercise every alternative in context, including single departures from canon.
  for (const baseline of [0, 1, 2]) {
    for (let i = 0; i < rounds.length; i++) {
      for (const pick of [0, 1, 2]) {
        const result = summarize(rounds.map((r, j) => r[j === i ? pick : baseline]), 'pooled');
        if (!result?.identity || result.journey || !Object.values(result.position).every(Number.isFinite)) {
          errors.push('Invalid pooled quiz result at round ' + (i + 1));
        }
      }
    }
  }

  const by = Object.fromEntries(Object.keys(UNIVERSES).map((u) => [u, CHARACTERS.filter((c) => c.universe === u).length]));
  console.log(`${CHARACTERS.length} characters (${CHARACTERS.filter((c) => c.spotlight).length} spotlight): ${Object.entries(by).map(([u, k]) => `${u} ${k}`).join(', ')}`);
} finally {
  await server.close();
}

for (const w of warns) console.log(`  warn  ${w}`);
for (const e of errors) console.log(`  ERROR ${e}`);
console.log(`${errors.length} errors, ${warns.length} warnings`);
process.exitCode = errors.length ? 1 : 0;
