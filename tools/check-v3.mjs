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
  const comfort = [0,0,4,0,0, 4,0,4,0,0];
  const neutral = decision(comfort, 1);
  assert.equal(neutral.y, 50);
  assert.equal(decision(comfort.with(0, 4).with(6, 4), 1).y, 50);
  assert.equal(decision(comfort.with(9, 2), 1).y, 12.5);
  assert.equal(decision(comfort.with(0, 2), 1).y, 12.5);
  assert.ok(decision(comfort.with(4, 1), 1).y < 50);
  assert.ok(decision(rescue.with(2, 4), 1).y < good.y);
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
  assert.equal(summarize([bad, neutral, good, good, good]).journey.pattern, 'early turnaround');
  assert.notEqual(summarize([bad, bad, good, good, good]).journey.pattern, 'early turnaround');
  assert.equal(summarize([bad, neutral, good, good]).journey.pattern, 'early turnaround');
  assert.notEqual(summarize([bad, neutral, neutral, good, good]).journey.pattern, 'early turnaround');
  assert.notEqual(summarize([bad, neutral, good, good, bad]).journey.pattern, 'early turnaround');
  const rebound = summarize([good, bad, bad, good]);
  assert.equal(summarize([bad, bad, good, neutral, bad, neutral]).journey.pattern, 'mixed');
  assert.equal(summarize([neutral, bad, bad, good]).journey.pattern, 'mixed');
  assert.equal(summarize([bad, bad, good, good]).journey.pattern, 'rising');
  assert.equal(summarize([bad, bad, neutral, neutral]).journey.pattern, 'mixed');
  assert.equal(summarize([good, good, neutral, neutral]).journey.pattern, 'declining');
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
  assert.equal(summarize([good, bad]).identity, null);
  assert.deepEqual(fall.identity, rebound.identity);
  assert.deepEqual(fall.identity, summarize([bad, good, forced, bad, good], 'pooled').identity);
  assert.equal(summarize([good, good, good]).identity.duringHarm, null);
  const instrumental = decision(attack.with(4, 0), 1);
  const protectiveForce = decision(rescue.with(0, 4), 1);
  const defense = decision(comfort.with(0, 4).with(6, 4), 1);
  assert.equal(summarize([defense, good, good]).identity.evidence.personalGain, 0);
  assert.equal(summarize([protectiveForce, protectiveForce, good, good, good]).identity.evidence.riskyProtection, 0);
  assert.equal(summarize([instrumental, instrumental, good]).identity.label, 'instrumental harm');
  assert.equal(summarize([bad, bad, good]).identity.label, 'deliberate cruelty');
  assert.equal(summarize([protectiveForce, protectiveForce, bad]).identity.label, 'protective aims, harmful means');

  const report = [];
  const { migrated, profileV3 } = await server.ssrLoadModule('/src/data/v3/index.ts');
  const complete = {};
  const batch = Object.assign({}, ...Object.values(migrated));
  assert.ok(Object.keys(cases).every(id => !(id in batch)), 'Pilot shadows a migrated profile');
  for (const c of CHARACTERS) {
    const profile = profileV3(c);
    if (profile) complete[c.id] = profile;
  }
  assert.deepEqual(Object.keys(complete).sort(), Object.keys(batch).sort());
  const full = ['joker', ...Object.keys(batch)];
  for (const [id, rows] of Object.entries({ ...batch, ...cases })) {
    const { moments } = CHARACTERS.find(c => c.id === id);
    const profile = complete[id];
    let last = -1;
    const events = profile ? profile.timeline.map(t => t.reading) : rows.map(([title, ratings, note]) => {
      const i = moments.findIndex(m => m.title === title);
      assert.ok(i > last && note, id + ' missing or out of sequence: ' + title);
      last = i;
      return decision(ratings, moments[i].impact);
    });
    const continuity = profile?.continuity ?? (id === 'joker' ? 'pooled' : 'single');
    const result = profile ? profile.summary : summarize(events, continuity);
    if (id === 'suzaku') {
      assert.equal(events[4].weight, 0);
      assert.deepEqual(result, summarize(events.filter((_, i) => i !== 4)));
    }
    if (profile) profile.timeline.forEach(({ scene }) => {
      if (scene.still) assert.equal(moments[scene.still - 1].title, scene.title);
      else assert.equal(scene.title, 'The hostage vote');
    });
    const identity = result.identity.label;
    assert.deepEqual(result.identity, summarize(events.toReversed(), continuity).identity);
    const pattern = result.journey?.pattern ?? 'pooled';
    if (id === 'iroh') assert.equal(pattern, 'early turnaround');
    if (['harry', 'ron', 'hermione'].includes(id)) {
      assert.equal(result.journey, null);
      assert.deepEqual(Object.keys(profile.byMedium).sort(), ['book', 'film']);
      for (const medium of ['book', 'film']) {
        const group = profile.timeline.filter(t => t.scene.source.endsWith('(' + medium + ')'));
        assert.equal(group.length, (id === 'harry') === (medium === 'film') ? 4 : 2);
        const summary = profile.byMedium[medium];
        assert.equal(summary.journey === null, group.length < 3);
        if (!summary.journey) continue;
        let changes = 0, checks = 0;
        const readings = group.map(t => t.reading);
        group.forEach(({ ratings, scene }, i) => ratings.forEach((n, j) => {
          for (const alt of [n - 1, n + 1]) {
            if (alt < 0 || alt > 4) continue;
            const changed = decision(ratings.with(j, alt), scene.impact);
            checks++;
            if (summarize(readings.with(i, changed)).journey?.pattern !== summary.journey.pattern) changes++;
          }
        }));
        console.log(id, medium, summary.journey.pattern, changes, 'flips in', checks);
      }
    }
    if (['zuko', 'iroh', 'snape', 'dumbledore'].includes(id)) {
      console.log(id, 'readings', events.map(e => Math.round(e.light)).join(' '), 'closing', result.journey.closingRun);
      console.log(id, 'range', Math.round(result.range), 'sd', Math.round(result.variability),
        'severe share', Math.round(result.identity.severeShare));
    }
    if (id === 'shirley' || id === 'maul') {
      assert.equal(pattern, 'mixed');
      events.forEach((_, index) => {
        assert.equal(summarize(events.filter((_, i) => i !== index)).journey.pattern, pattern, rows[index][0]);
      });
    }
    if (id === 'joker' || id === 'palpatine') {
      const pilot = summarize(events.slice(-3));
      console.log(id, 'original three with revised formula', pilot.position, 'malice', pilot.malice);
      if (id === 'joker') assert.equal(pilot.journey.pattern, 'persistently dark');
    }
    if (id === 'lelouch') {
      const before = summarize(events.filter((_, i) => rows[i][0] !== 'The hostage vote'));
      assert.equal(before.journey.pattern, 'sustained recovery');
      assert.equal(pattern, 'final reversal');
      assert.equal(before.identity.label, identity);
    }
    if (full.includes(id) && result.journey) {
      const sensitive = rows.filter((_, i) =>
        summarize(events.filter((_, j) => j !== i)).journey.pattern !== pattern);
      console.log(id, 'omissions changing pattern:', sensitive.map(r => r[0]));
    }
    if (id === 'anakin') assert.equal(pattern, 'final reversal');
    if (id === 'zuko') assert.equal(pattern, 'sustained recovery');
    const omissions = rows.filter((_, i) =>
      summarize(events.filter((_, j) => j !== i), continuity).identity?.label !== identity);
    if (full.includes(id)) console.log(id, 'identity changes without:', omissions.map(r => r[0]));
    let flips = 0, identityFlips = 0, trials = 0;
    rows.forEach(([, ratings], i) => ratings.forEach((value, j) => {
      for (const next of [value - 1, value + 1]) {
        if (next < 0 || next > 4) continue;
        const alternative = decision(ratings.with(j, next), profile?.timeline[i].scene.impact ?? events[i].weight);
        trials++;
        const changed = summarize(events.with(i, alternative), continuity);
        if (changed.identity?.label !== identity) identityFlips++;
        if (changed.journey?.pattern !== result.journey?.pattern) flips++;
      }
    }));
    report.push({ id, scenes: rows.length, x: Math.round(result.position.x), y: Math.round(result.position.y),
      identity, pattern, identityFlips, flips: result.journey ? flips : '-', trials });
  }
  console.table(report);
  const migratedRows = report.filter(r => complete[r.id]);
  for (const key of ['trials', 'identityFlips', 'flips']) {
    console.log('Migrated', key, migratedRows.reduce((n, row) => n + (Number(row[key]) || 0), 0));
  }
  console.log('Calibration decisions:', report.reduce((n, r) => n + r.scenes, 0),
    'one-step trials:', report.reduce((n, r) => n + r.trials, 0));
} finally {
  await server.close();
}
