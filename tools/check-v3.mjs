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
  assert.equal(summarize([good, bad, decision(Array(10).fill(0).with(5, 4), 1)]).journey.closingRun, 0);
  assert.equal(summarize([good, bad, good], 'pooled').journey, null);
  assert.ok(decision(attack.with(4, 0), 1).y > bad.y);
  assert.equal(decision(attack.with(4, 0), 1).x, bad.x);
  assert.equal(summarize([bad, bad, bad]).journey.pattern, 'persistently dark');
  assert.equal(summarize([good, bad, bad, bad]).journey.pattern, 'sustained fall');

  const report = [];
  const full = ['joker', 'palpatine', 'anakin', 'lelouch'];
  for (const [id, rows] of Object.entries(cases)) {
    const { moments } = CHARACTERS.find(c => c.id === id);
    if (full.includes(id)) {
      assert.deepEqual(rows.map(r => r[0]).sort(), moments.map(m => m.title).sort());
    }
    // Kenobi precedes Rebels. Keep the production still indices untouched.
    const order = moments.map(m => m.title);
    if (id === 'anakin') {
      order.splice(order.indexOf('Not your failure'), 1);
      order.splice(order.indexOf('Malachor'), 0, 'Not your failure');
    }
    let last = -1;
    const events = rows.map(([title, ratings, note]) => {
      const i = order.indexOf(title);
      assert.ok(i > last && note, id + ' missing or out of sequence: ' + title);
      last = i;
      return decision(ratings, moments.find(m => m.title === title).impact);
    });
    const continuity = id === 'joker' ? 'pooled' : 'single';
    const result = summarize(events, continuity);
    const pattern = result.journey?.pattern ?? 'pooled';
    if (id === 'joker' || id === 'palpatine') {
      const pilot = summarize(events.slice(-3));
      console.log(id, 'original three with revised formula', pilot.position, 'malice', pilot.malice);
      if (id === 'joker') assert.equal(pilot.journey.pattern, 'persistently dark');
    }
    if (id === 'lelouch') {
      // Stress test only. No extra scored scene in the canonical sample.
      const withInterruption = [...events.slice(0, -1), bad, events.at(-1)];
      assert.equal(summarize(withInterruption).journey.pattern, 'final reversal');
    }
    if (full.includes(id) && result.journey) {
      const sensitive = rows.filter((_, i) =>
        summarize(events.filter((_, j) => j !== i)).journey.pattern !== pattern);
      console.log(id, 'omissions changing pattern:', sensitive.map(r => r[0]));
    }
    if (id === 'anakin') assert.equal(pattern, 'final reversal');
    if (id === 'zuko') assert.equal(pattern, 'sustained recovery');
    let flips = 0, trials = 0;
    if (result.journey) rows.forEach(([, ratings], i) => ratings.forEach((value, j) => {
      for (const next of [value - 1, value + 1]) {
        if (next < 0 || next > 4) continue;
        const alternative = decision(ratings.with(j, next), events[i].weight);
        trials++;
        if (summarize(events.with(i, alternative)).journey?.pattern !== pattern) flips++;
      }
    }));
    report.push({ id, scenes: rows.length, x: Math.round(result.position.x), y: Math.round(result.position.y),
      malice: Math.round(result.malice), self: Math.round(result.selfInterest),
      harmfulAid: Math.round(result.harmfulProtection), dark: Math.round(result.darkExposure),
      run: result.journey?.longestDarkRun ?? '-', end: result.journey?.closingRun ?? '-',
      pattern, flips, trials });
  }
  console.table(report);
} finally {
  await server.close();
}
