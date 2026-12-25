import { createServer } from 'vite';
const s = await createServer({ server: { middlewareMode: true, hmr: false }, cacheDir: 'node_modules/.vite-check', optimizeDeps: { noDiscovery: true }, appType: 'custom', logLevel: 'error' });
const { CHARACTERS } = await s.ssrLoadModule('/src/data/characters.ts');
const { profile } = await s.ssrLoadModule('/src/model.ts');
const ids = process.argv.slice(2);
for (const c of CHARACTERS.filter((c) => !ids.length || ids.includes(c.id))) {
  const p = profile(c); console.log(c.id.padEnd(11), 'x', p.pos.x.toFixed(0).padStart(3), 'y', p.pos.y.toFixed(0).padStart(3), p.archetype.name);
}
await s.close();
