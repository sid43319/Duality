import assert from 'node:assert/strict';
import { createServer } from 'vite';
import { cases } from './calibration.mjs';

const server = await createServer({
  server: { middlewareMode: true, hmr: false },
  optimizeDeps: { noDiscovery: true },
  appType: 'custom',
});
try {
  const { decision, summarize } = await server.ssrLoadModule('/src/modelV3.ts');
  const { CHARACTERS } = await server.ssrLoadModule('/src/data/characters.ts');
  const rescue = [0,4,0,4,0, 4,4,4,0,0];
  const attack = [4,0,4,0,4, 4,0,4,0,4];
  const good = decision(rescue, 1);
  const bad = decision(attack, 1);
  const forced = decision(attack.with(5, 0), 5);
  assert.throws(() => decision([], 1), RangeError);
  assert.throws(() => decision(rescue.with(0, 5), 1), RangeError);
  assert.throws(() => decision(rescue, 0), RangeError);
  assert.equal(summarize([forced]), null);
  assert.equal(forced.x, 100);
  assert.equal(summarize([good, bad]).journey, null);
  assert.deepEqual(summarize([good, forced, bad]), summarize([good, bad]));
  assert.equal(decision(rescue.with(8, 4), 1).light, good.light);
  assert.equal(decision(attack.with(1, 4), 1).light, bad.light);
  assert.equal(decision(attack.with(6, 4), 1).culpability, 25);
  assert.equal(decision(attack.with(7, 0), 1).culpability, 0);
  for (let i = 0; i < 4; i++) {
    assert.ok(decision(rescue.with(4, i + 1), 1).light <= decision(rescue.with(4, i), 1).light);
  }
  const fall = summarize([good, good, bad, bad]);
  const rebound = summarize([good, bad, bad, good]);
  assert.deepEqual(fall.position, rebound.position);
  assert.equal(fall.journey.pattern, 'sustained fall');
  assert.equal(rebound.journey.pattern, 'final reversal');
  assert.equal(fall.variability, 50);
  assert.equal(fall.range, 100);
  assert.equal(fall.compassSpan, 100);
  assert.equal(summarize([good, decision(attack, 3)]).darkExposure, 75);
  assert.equal(summarize([good, good, good]).journey.recoveryPercent, null);

  const report = [];
  for (const [id, rows] of Object.entries(cases)) {
    const { moments } = CHARACTERS.find(c => c.id === id);
    let last = -1;
    const events = rows.map(([title, ratings, note]) => {
      const i = moments.findIndex(m => m.title === title);
      assert.ok(i > last && note, id + ' missing or out of sequence: ' + title);
      last = i;
      return decision(ratings, moments[i].impact);
    });
    const result = summarize(events);
    const pattern = result.journey.pattern;
    if (id === 'anakin') assert.equal(pattern, 'final reversal');
    if (id === 'zuko') assert.equal(pattern, 'sustained recovery');
    let flips = 0, trials = 0;
    rows.forEach(([, ratings], i) => ratings.forEach((value, j) => {
      for (const next of [value - 1, value + 1]) {
        if (next < 0 || next > 4) continue;
        const alternative = decision(ratings.with(j, next), events[i].weight);
        trials++;
        if (summarize(events.with(i, alternative)).journey?.pattern !== pattern) flips++;
      }
    }));
    report.push({ id, scenes: rows.length, x: Math.round(result.position.x), y: Math.round(result.position.y),
      range: Math.round(result.range), sd: Math.round(result.variability), pattern, flips, trials });
  }
  console.table(report);
} finally {
  await server.close();
}
