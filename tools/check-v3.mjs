import assert from 'node:assert/strict';
import { createServer } from 'vite';

const server = await createServer({
  server: { middlewareMode: true, hmr: false },
  cacheDir: 'node_modules/.vite-check', optimizeDeps: { noDiscovery: true },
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
  assert.equal(decision(comfort.with(0, 4).with(7, 0), 1).y, 50);
  assert.ok(decision([1,0,4,0,1,4,0,3,0,0], 1).y > decision([3,0,4,0,0,4,0,4,0,4], 1).y);
  for (let i = 0; i < 4; i++) {
    assert.ok(decision(comfort.with(4, i + 1), 1).y <= decision(comfort.with(4, i), 1).y);
  }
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
  assert.equal(summarize([bad, neutral, good, good, good]).journey.pattern, 'recorded shift');
  assert.equal(summarize([bad, bad, good, good, good]).journey.pattern, 'early turnaround');
  assert.equal(summarize([bad, neutral, good, good]).journey.pattern, 'recorded shift');
  assert.equal(summarize([bad, neutral, neutral, good, good]).journey.pattern, 'rising');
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
  assert.notEqual(summarize([defense, defense, good]).identity.label, 'instrumental harm');
  assert.notEqual(summarize([good, good, good, bad]).identity.label, 'self-sacrifice and cruelty');
  assert.equal(fall.identity.provisional, true);
  const { summarizeTimelines } = await server.ssrLoadModule('/src/data/v3/continuities.ts');
  const split = summarizeTimelines([good, bad, good, bad].map((reading, i) => ({
    reading, continuities: i < 2 ? ['a', 'b'] : [i === 2 ? 'a' : 'b'],
  })));
  assert.equal(split.summary.journey, null);
  assert.equal(split.summary.position.x, 50);
  assert.equal(split.byContinuity.a.position.x, 100 / 3);
  assert.equal(split.byContinuity.b.position.x, 200 / 3);

  const report = [];
  const stats = {};
  const { migrated, profileV3 } = await server.ssrLoadModule('/src/data/v3/index.ts');
  const complete = {};
  const batch = Object.assign({}, ...Object.values(migrated));
  for (const c of CHARACTERS) {
    const profile = profileV3(c);
    assert.ok(profile?.summary?.identity, c.id);
    complete[c.id] = profile;
  }
  assert.deepEqual(Object.keys(complete).sort(), Object.keys(batch).sort());
  const { journeyCopy, identityCopy } = await server.ssrLoadModule('/src/data/v3/copy.ts');
  const displayName = p => identityCopy(p.summary, p.timeline).name;
  assert.equal(displayName(complete.draco), 'Harm and hesitation');
  assert.notEqual(displayName(complete.draco), displayName(complete.voldemort));
  const branches = {
    magneto: [[1,2,3,4,5], [1,2,6,7,8,9,10]],
    xavier: [[1,2,3,4,5], [1,2,3,6,7,8,9]],
    wolverine: [[1,2,3,4,5,6], [1,7,8,9]],
    mystique: [[1,2,3,4,5], [1,6,7,8,9,10]],
  };
  const unpictured = ['xavier-3', 'xavier-9', 'magneto-10'];
  for (const c of CHARACTERS.filter(c => c.universe === 'xmen')) {
    const revised = profileV3(c, 'revised');
    for (const [i, p] of [complete[c.id], revised].entries()) {
      assert.deepEqual(Object.keys(p.byContinuity), [i ? 'revised' : 'original']);
      const number = t => c.moments.findIndex(m => m.title === t.scene.title) + 1;
      assert.deepEqual(p.timeline.map(number), branches[c.id][i]);
      assert.ok(p.timeline.every(t => t.scene.source));
      // A scene keeps its number even when no honest picture exists. These three show their question instead.
      for (const t of p.timeline) assert.equal(t.scene.still, unpictured.includes(`${c.id}-${number(t)}`) ? undefined : number(t));
      assert.ok(p.summary.identity && p.summary.journey);
      assert.deepEqual(p.summary, summarize(p.timeline.map(t => t.reading)));
      if (c.id === 'mystique') {
        assert.equal(p.timeline.some(t => t.scene.title === 'The assassination'), i === 0);
        assert.equal(p.timeline.some(t => t.scene.title === 'Lowering the gun'), i === 1);
      }
    }
    checkSensitivity(revised, decision, summarize, stats);
    console.log(c.id, 'revised', displayName(revised), revised.summary.journey.pattern);
  }
  const pathName = p => journeyCopy(p.summary.journey.pattern, p.timeline.filter(t => t.reading.weight)).name;
  const euphy = complete.euphemia;
  const order = euphy.timeline.find(t => t.scene.title === 'The forced order');
  assert.equal(order.reading.weight, 0);
  assert.deepEqual(euphy.summary, summarize(euphy.timeline.filter(t => t !== order).map(t => t.reading)));
  assert.equal(pathName(euphy), 'Consistently light');
  assert.notEqual(pathName(complete.katara), pathName(complete.anakin));
  const read = (id, title) => complete[id].timeline.find(t => t.scene.title === title).reading;
  const rescueHama = read('katara', 'Hama’s lesson'), revenge = read('katara', 'The wrong man');
  assert.equal(rescueHama.x, revenge.x);
  assert.ok(rescueHama.culpability < revenge.culpability);
  assert.ok(read('grievous', 'No witnesses').culpability > read('grievous', 'Inside the lair').culpability);
  assert.equal(complete.draco.continuity, 'single');
  assert.equal(complete.voldemort.continuity, 'single');
  for (const [id, before, after] of [
    ['snape', 'The prophecy', 'Lily'], ['zuko', 'Hiring the assassin', 'The apology'],
    ['hermione', 'Staying with Harry', 'Malfoy Manor'],
  ]) {
    const titles = complete[id].timeline.map(t => t.scene.title);
    assert.ok(titles.includes(before) && titles.indexOf(before) < titles.indexOf(after));
  }
  assert.equal(complete.zuko.timeline.length, 10);
  assert.ok(complete.dumbledore.summary.identity.traits.includes('repeatedly overrides others’ rights'));
  assert.equal(complete.frank.timeline.length, 6);
  assert.ok(complete.frank.timeline.some(t => t.scene.title === 'Saving Donny'));
  assert.equal(complete.jonathan.timeline[0].scene.title, 'Saving Lex');
  assert.equal(complete.kushida.timeline[0].scene.title, 'Her old class');
  assert.equal(complete.joker.byContinuity['Telltale villain'].journey, null);
  assert.equal(complete.joker.byContinuity['Telltale vigilante'].journey, null);
  assert.equal(Object.keys(complete.peter.byContinuity).length, 4);
  for (const id of Object.keys(batch)) {
    const { moments } = CHARACTERS.find(c => c.id === id);
    const profile = complete[id];
    const rows = profile.timeline.map(t => [t.scene.title]);
    const events = profile.timeline.map(t => t.reading);
    const { continuity, summary: result } = profile;
    if (Object.keys(profile.byContinuity).length > 1) assert.equal(result.journey, null);
    if (id === 'suzaku') {
      assert.equal(events[4].weight, 0);
      assert.deepEqual(result, summarize(events.filter((_, i) => i !== 4)));
    }
    profile.timeline.forEach(({ scene }) => {
      if (scene.still <= moments.length) assert.equal(moments[scene.still - 1].title, scene.title);
      else {
        assert.ok(['The hostage vote', 'Hiring the assassin', 'The prophecy', 'Staying with Harry', 'Saving Donny', 'The graveside', 'Betraying Daki', 'The hotel', 'The prison rig', 'Facing Yon Rha', 'Keeping Zero’s secret', 'Moira’s memories', 'Giving memories back', 'Turning on Apocalypse'].includes(scene.title)
          || ['toph/The library', 'selina/The trap', 'selina/The apple', 'alfred/The fire', 'alfred/Burning the forest', 'alfred/The café'].includes(`${id}/${scene.title}`), `${id}: ${scene.title} has no picture`);
        for (const [field, limit] of Object.entries({ title: 4, setup: 30, choice: 25, q: 14 })) {
          assert.ok(scene[field].split(/\s+/).length <= limit, scene.title + ' ' + field);
        }
      }
    });
    const identity = result.identity.label;
    assert.deepEqual(result.identity, summarize(events.toReversed(), continuity).identity);
    const pattern = result.journey?.pattern ?? 'pooled';
    if (id === 'anakin') assert.equal(continuity, 'single');
    if (['harry', 'ron', 'hermione'].includes(id)) {
      assert.equal(result.journey, null);
      assert.deepEqual(Object.keys(profile.byContinuity).sort(), ['book', 'film']);
      assert.ok(profile.timeline.some(t => t.continuities.length === 2));
    }
    if (['zuko', 'iroh', 'snape', 'dumbledore'].includes(id)) {
      console.log(id, 'readings', events.map(e => Math.round(e.light)).join(' '), 'closing', result.journey.closingRun);
      console.log(id, 'range', Math.round(result.range), 'sd', Math.round(result.variability),
        'severe share', Math.round(result.identity.severeShare));
    }
    if (id === 'maul') {
      const betrayal = rows.findIndex(([title]) => title === 'Betraying Daki');
      assert.ok(betrayal >= 0);
      assert.equal(rows[betrayal + 1][0], 'The offered blade');
      assert.equal(events[betrayal].x, 100);
      assert.equal(events[betrayal + 1].benefit, 100);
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
    if (result.journey) {
      const sensitive = rows.filter((_, i) =>
        summarize(events.filter((_, j) => j !== i)).journey.pattern !== pattern);
      console.log(id, 'omissions changing pattern:', sensitive.map(r => r[0]));
    }
    if (id === 'anakin') assert.equal(pattern, 'final reversal');
    if (id === 'luke') assert.notEqual(summarize([...events, bad]).identity.label, 'self-sacrifice and cruelty');
    const omissions = rows.filter((_, i) =>
      summarize(events.filter((_, j) => j !== i), continuity).identity?.label !== identity);
    console.log(id, 'identity changes without:', omissions.map(r => r[0]));
    assert.equal(result.identity.provisional, events.filter(e => e.weight).length <= 3 ||
      omissions.length * 3 > events.filter(e => e.weight).length);
    report.push({ id, x: Math.round(result.position.x), y: Math.round(result.position.y),
      identity, provisional: result.identity.provisional, pattern: Object.entries(profile.byContinuity)
        .map(([key, group]) => (key === 'main' ? '' : key + ' ') + (group.journey?.pattern ?? 'insufficient')).join(', ') });
    checkSensitivity(profile, decision, summarize, stats);
  }
  console.table(report);
  console.log('Profiles', report.length, 'decisions', Object.values(complete).reduce((n, p) => n + p.timeline.length, 0),
    'provisional identities', report.filter(r => r.provisional).length);
  console.table(stats);
} finally {
  await server.close();
}

function checkSensitivity(profile, decision, summarize, stats) {
  const entries = profile.timeline;
  const events = entries.map(t => t.reading);
  const tally = (metric, changed) => {
    const row = stats[metric] ??= { trials: 0, changes: 0 };
    row.trials++;
    if (changed) row.changes++;
  };
  entries.forEach(({ratings, scene, reading, continuities}, i) => {
    [...ratings, scene.impact].forEach((value, j) => {
      const impact = j === 10;
      if (j === 1) return; // Benefit is descriptive only.
      for (const next of [value - 1, value + 1]) {
        if (next < (impact ? 1 : 0) || next > (impact ? 5 : 4)) continue;
        const alt = impact ? decision(ratings, next) : decision(ratings.with(j, next), scene.impact);
        if (!reading.weight && !alt.weight) continue;
        const changed = summarize(events.with(i, alt), profile.continuity);
        const prefix = impact ? 'impact ' : 'rating ';
        const changedInput = keys => keys.some(k => reading[k] !== alt[k]);
        if (changedInput(['weight','x','y'])) {
          const {x,y} = profile.summary.position;
          tally(prefix + 'shift >= 2 points', Math.hypot(x - changed.position.x, y - changed.position.y) >= 2);
        }
        if (changedInput(['weight','x','culpability','malice','selfInterest','benevolence','rights','sacrifice'])) {
          tally(prefix + 'identity', changed.identity?.label !== profile.summary.identity?.label);
        }
        if (!changedInput(['weight','light','benevolence'])) continue;
        for (const key of continuities) {
          const original = profile.byContinuity[key].journey;
          if (!original) continue;
          const group = entries.map((t,k) => k === i ? alt : t.reading)
            .filter((_,k) => entries[k].continuities.includes(key));
          const pattern = summarize(group).journey?.pattern;
          if (impact && pattern !== original.pattern) {
            console.log('Impact-sensitive trajectory', scene.title, key, value, next, original.pattern, pattern);
          }
          tally(prefix + 'trajectory', pattern !== original.pattern);
        }
      }
    });
  });
}
