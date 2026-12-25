// The checks keep their own cache, so they never rewrite the one a running dev server is using.
// Every plain label must fit inside the scores. See src/data/roles.ts.
import { createServer } from 'vite';

const server = await createServer({
  server: { middlewareMode: true, hmr: false }, cacheDir: 'node_modules/.vite-check', optimizeDeps: { noDiscovery: true }, appType: 'custom',
});
const errors = [];
try {
  const { CHARACTERS } = await server.ssrLoadModule('/src/data/characters.ts');
  const { HISTORIES, kindred } = await server.ssrLoadModule('/src/data/v3/histories.ts');
  const { CAST } = await server.ssrLoadModule('/src/data/roles.ts');
  const { DOSSIERS, QUESTIONS } = await server.ssrLoadModule('/src/data/dossiers.ts');
  const { ORDER, encode, decode, OURS } = await server.ssrLoadModule('/src/lib/tierlist.ts');
  // Shared links are one digit per person, so everyone needs exactly one place in the order.
  if (new Set(ORDER).size !== ORDER.length || ORDER.length !== CAST.length || CAST.some(([id]) => !ORDER.includes(id))) errors.push('ORDER in lib/tierlist.ts must list every character once');
  if (JSON.stringify(Object.entries(decode(encode(OURS))).sort()) !== JSON.stringify(Object.entries(OURS).sort())) errors.push('A shared tier list does not survive its own link');
  const { WEBS } = await server.ssrLoadModule('/src/data/webs.ts');

  /** x is harm, y is acting for others, light is every choice in order. All run 0 to 100. */
  const LIMITS = {
    pure: s => s.x <= 20 && s.y >= 75,
    hero: s => s.x <= 60 && s.y >= 60,
    redeemed: s => Math.min(...s.light) <= 35 && s.light.at(-1) >= 80,
    antihero: s => s.x >= 20 && s.y >= 35,
    grey: s => s.y >= 35 && s.y <= 80,
    fallen: s => s.light.some((v, i) => v >= 70 && Math.min(...s.light.slice(i)) <= v - 50),
    villain: s => s.x >= 55 && s.y <= 45,
    monster: s => s.x >= 75 && s.y <= 15,
  };
  const seen = new Set();
  for (const [id, role, hook] of CAST) {
    if (!HISTORIES[id]) { errors.push(`${id}: no such character`); continue; }
    if (seen.has(id)) errors.push(`${id}: listed twice`);
    seen.add(id);
    const { position } = HISTORIES[id].summary;
    const s = { ...position, light: HISTORIES[id].timeline.filter(t => t.reading.weight).map(t => t.reading.light) };
    if (!LIMITS[role](s)) errors.push(`${id}: the scores do not allow "${role}" (harm ${Math.round(s.x)}, for others ${Math.round(s.y)})`);
    if (hook.split(' ').length > 16) errors.push(`${id}: the sentence is over 16 words`);
    if (hook.includes('—')) errors.push(`${id}: em dash`);
  }
  for (const c of CHARACTERS) if (!seen.has(c.id)) errors.push(`${c.id}: no label`);

  for (const [id, d] of Object.entries(DOSSIERS)) {
    const titles = new Set(HISTORIES[id].timeline.map(t => t.scene.title));
    for (const t of [d.turning[0], ...d.known.map(k => k[2]), ...d.would.map(w => w[3])]) {
      if (t && !titles.has(t)) errors.push(`${id}: no scene called "${t}"`);
    }
    for (const [who] of d.like) if (!HISTORIES[who]) errors.push(`${id}: no character called ${who}`);
    const own = WEBS[CHARACTERS.find(c => c.id === id).universe].ties;
    for (const [who] of d.people) if (!own.some(t => [t.a, t.b].includes(id) && [t.a, t.b].includes(who))) errors.push(`${id}: no tie to ${who}`);
    if (d.would.filter(([ask]) => ask in QUESTIONS).length < 1 || d.would.length < 4) errors.push(`${id}: too few answers`);
    for (const [who] of d.like) if (!kindred(id, 8).includes(who) && id !== who) errors.push(`${id}: the scores do not put ${who} close`);
    for (const [t] of [[d.who, 60], [d.defence, 45], [d.charge, 45]].filter(([t, max]) => t.split(' ').length > max)) errors.push(`${id}: too long: ${t.slice(0, 40)}`);
    if (JSON.stringify(d).includes('—')) errors.push(`${id}: em dash in the page copy`);
  }
  const { more } = await server.ssrLoadModule('/src/data/dossiers/more.ts');
  for (const [q, rows] of Object.entries(more)) for (const [id, , , t] of rows) {
    if (!HISTORIES[id].timeline.some(s => s.scene.title === t)) errors.push(`${id}, ${q}: no scene called "${t}"`);
    if (DOSSIERS[id].would.some(([ask]) => ask === q)) errors.push(`${id}, ${q}: answered twice`);
  }
  for (const c of CHARACTERS) if (!DOSSIERS[c.id]) errors.push(`${c.id}: no page`);
  const { WHAT_IFS, split } = await server.ssrLoadModule('/src/data/whatIf.ts');
  for (const w of WHAT_IFS) {
    const { after, readings } = split(w);
    const s = { ...after, light: readings.map(r => r.light) };
    if (!LIMITS[w.role](s)) errors.push(`${w.id}, what if: the scores do not allow "${w.role}" (harm ${Math.round(s.x)}, for others ${Math.round(s.y)}, ${s.light.map(Math.round)})`);
    if (JSON.stringify(w).includes('—')) errors.push(`${w.id}, what if: em dash`);
    for (const [, , who] of w.others) if (who && !HISTORIES[who]) errors.push(`${w.id}, what if: no character called ${who}`);
    for (const t of [w.result, w.because, w.doubt, ...w.then.map(t => t[1])]) if (t.split(' ').length > 30) errors.push(`${w.id}, what if: too long: ${t.slice(0, 40)}`);
  }
  // The other X-Men timeline changes the scenes, so its answers are checked against its own.
  const { profileV3 } = await server.ssrLoadModule('/src/data/v3/index.ts');
  const { xmenRevised } = await server.ssrLoadModule('/src/data/dossiers/smallvilleXmen.ts');
  for (const [id, d] of Object.entries(xmenRevised)) {
    const titles = profileV3(CHARACTERS.find(c => c.id === id), 'revised').timeline.map(t => t.scene.title);
    for (const t of [d.turning[0], ...d.known.map(k => k[2]), ...d.would.map(w => w[3])]) if (t && !titles.includes(t)) errors.push(`${id}, revised: no scene called "${t}"`);
  }
  console.log(`${CAST.length} labels, ${Object.keys(DOSSIERS).length} pages, ${errors.length} errors`);
  for (const e of errors) console.log('  error ', e);
} finally { await server.close(); }
process.exit(errors.length ? 1 : 0);
