// Every plain label must fit inside the scores. See src/data/roles.ts.
import { createServer } from 'vite';

const server = await createServer({
  server: { middlewareMode: true, hmr: false }, optimizeDeps: { noDiscovery: true }, appType: 'custom',
});
const errors = [];
try {
  const { CHARACTERS } = await server.ssrLoadModule('/src/data/characters.ts');
  const { HISTORIES } = await server.ssrLoadModule('/src/data/v3/histories.ts');
  const { CAST } = await server.ssrLoadModule('/src/data/roles.ts');
  const { DOSSIERS } = await server.ssrLoadModule('/src/data/dossiers.ts');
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
    for (const t of [d.turning.scene, ...d.known.map(k => k.scene), ...d.would.map(w => w.scene)]) {
      if (t && !titles.has(t)) errors.push(`${id}: no scene called "${t}"`);
    }
    for (const [who] of d.like) if (!HISTORIES[who]) errors.push(`${id}: no character called ${who}`);
    const own = WEBS[CHARACTERS.find(c => c.id === id).universe].ties;
    for (const [who] of d.people) if (!own.some(t => [t.a, t.b].includes(id) && [t.a, t.b].includes(who))) errors.push(`${id}: no tie to ${who}`);
    if (JSON.stringify(d).includes('—')) errors.push(`${id}: em dash in the page copy`);
  }
  console.log(`${CAST.length} labels, ${Object.keys(DOSSIERS).length} new page(s), ${errors.length} errors`);
  for (const e of errors) console.log('  error ', e);
} finally { await server.close(); }
process.exit(errors.length ? 1 : 0);
