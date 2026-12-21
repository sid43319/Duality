import assert from 'node:assert/strict';
import { createServer } from 'vite';

const server = await createServer({
  server: { middlewareMode: true, hmr: false },
  optimizeDeps: { noDiscovery: true },
  appType: 'custom',
});
try {
  const { CHARACTERS } = await server.ssrLoadModule('/src/data/characters.ts');
  const { profile, fingerprint, archetypeOf, tierOf } = await server.ssrLoadModule('/src/model.ts');
  const { included, liveProfile, prefixProfiles } = await server.ssrLoadModule('/src/lib/live.ts');
  const base = CHARACTERS[0];
  const choice = (util, duty, virtue, impact = 1) =>
    ({ ...base.moments[0], util, duty, virtue, impact });
  const score = (...moments) => profile({ ...base, moments });

  assert.equal(score(choice(-2, -2, -2)).controversy, 0);
  const reversal = score(choice(-2, -2, -2), choice(2, 2, 2));
  assert.equal(reversal.within, 0);
  assert.equal(reversal.between, 100);
  assert.equal(reversal.controversy, 100);
  const disagreement = score(choice(-2, 2, 0));
  assert.equal(disagreement.between, 0);
  assert.ok(disagreement.within > 80);
  assert.equal(score(choice(-2, -2, -2, 3), choice(2, 2, 2)).controversy, 50 * Math.sqrt(3));
  assert.equal(archetypeOf({ x: 49, y: 49 }, 0).name, 'Drifter');
  assert.notEqual(archetypeOf({ x: 50, y: 49 }, 0).name, 'Drifter');
  assert.notEqual(archetypeOf({ x: 49, y: 50 }, 0).name, 'Drifter');
  assert.equal(tierOf(69.5), 'A');

  for (const c of CHARACTERS) {
    const p = profile(c);
    const all = included(c, new Set(), new Set());
    assert.deepEqual(liveProfile(c, all), p);
    assert.equal(liveProfile(c, all.map(() => false)), null);
    const removed = included(c, new Set([0]), new Set());
    const trail = prefixProfiles(c, removed);
    assert.equal(trail[0], null);
    assert.deepEqual(trail.at(-1), profile({ ...c, moments: c.moments.slice(1) }));
    for (const v of c.versions ?? []) {
      const only = included(c, new Set(), new Set(c.versions.filter(name => name !== v)));
      const moments = c.moments.filter(m => m.source === v);
      assert.ok(moments.length, c.id + ' unused version ' + v);
      assert.deepEqual(liveProfile(c, only), profile({ ...c, moments }));
    }
    const neutral = c.moments.map(m => ({ ...m, duty: 0, virtue: 0, util: 0 }));
    assert.deepEqual(p.pos, score(...neutral).pos);
    for (const v of Object.values(fingerprint(p))) assert.ok(v >= 0 && v <= 100);
    const ratings = c.moments.flatMap(m => Array(m.impact).fill([m.util, m.duty, m.virtue]).flat());
    const mean = ratings.reduce((a, b) => a + b) / ratings.length;
    const variance = ratings.reduce((sum, v) => sum + (v - mean) ** 2, 0) / ratings.length;
    assert.ok(Math.abs(p.controversy - 50 * Math.sqrt(variance)) < 1e-8, c.id);
  }
  console.log('Model checks passed for', CHARACTERS.length, 'characters.');
} finally {
  await server.close();
}
