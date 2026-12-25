// Plays the quiz thousands of times, to see that every result can happen and none swallows the rest.
import { createServer } from 'vite';

const server = await createServer({
  server: { middlewareMode: true, hmr: false }, cacheDir: 'node_modules/.vite-check', optimizeDeps: { noDiscovery: true }, appType: 'custom',
});
const errors = [];
try {
  const { deal, judge, imagine, seeded } = await server.ssrLoadModule('/src/lib/quiz.ts');
  const { CAST, ROLES, ROLE_OF } = await server.ssrLoadModule('/src/data/roles.ts');
  const { SCENARIOS, ACTS, PER_ACT } = await server.ssrLoadModule('/src/data/quiz.ts');

  for (const [id] of CAST) if (SCENARIOS.filter(s => s.id === id).length !== 1) errors.push(`${id}: needs exactly one scene`);
  for (const s of SCENARIOS) {
    const words = t => t.split(/\s+/).length;
    if (words(s.you) > 50) errors.push(`${s.id}: the setup is ${words(s.you)} words`);
    for (const o of [s.canon, ...s.alts]) {
      if (words(o.text) > 14) errors.push(`${s.id}: long option: ${o.text}`);
      if (words(o.cost) > 24) errors.push(`${s.id}: long cost: ${o.cost}`);
    }
    if (JSON.stringify(s).includes('—')) errors.push(`${s.id}: em dash`);
  }

  const PLAYS = 2000;
  const by = f => (rounds) => rounds.map(r => { const v = r.options.map(o => f(o, r)); return v.indexOf(Math.max(...v)); });
  const players = {
    'random clicks': (rounds, random) => rounds.map(r => Math.floor(random() * r.options.length)),
    'imaginary people': imagine,
  };
  const share = (count, total) => Object.entries(count).sort((a, b) => b[1] - a[1]).map(([k, v]) => `${k} ${(100 * v / total).toFixed(1)}`).join(', ');
  for (const [name, play] of Object.entries(players)) {
    const random = seeded(name.length * 101), roles = {}, who = {};
    for (let n = 0; n < PLAYS; n++) {
      const rounds = deal([], random);
      const r = judge(rounds, play(rounds, random));
      roles[r.role] = (roles[r.role] ?? 0) + 1;
      who[r.close[0]] = (who[r.close[0]] ?? 0) + 1;
    }
    console.log(`${name}: ${share(roles, PLAYS)}`);
    console.log(`  closest: ${share(who, PLAYS)}`);
    if (name !== 'imaginary people') continue;
    for (const role of Object.keys(ROLES)) if ((roles[role] ?? 0) < PLAYS * .02) errors.push(`${role}: almost nobody gets this result`);
    for (const [id] of CAST) if (!who[id]) errors.push(`${id}: nobody ever matches them`);
    for (const [id, n] of Object.entries(who)) if (n > PLAYS * .1) errors.push(`${id}: ${(100 * n / PLAYS).toFixed(1)}% of players match them`);
  }

  // Somebody who always answers one way must get the obvious result.
  const steady = {
    kindest: [by(o => o.kind), ['pure', 'hero']],
    harshest: [by(o => -o.kind), ['monster']],
    'the ends justify it': [by(o => (o.hurtToHelp ? 9 : 0) + o.reading.benevolence / 100), ['antihero']],
    'kind, then cruel': [by((o, r) => r.act === 2 ? -o.kind : r.act === 0 ? o.kind : -Math.abs(o.kind - .5)), ['fallen']],
    'cruel, then kind': [by((o, r) => r.act === 0 ? -o.kind : r.act === 2 ? o.kind : -Math.abs(o.kind - .5)), ['redeemed']],
  };
  const random = seeded(3);
  for (const [name, [play, want]] of Object.entries(steady)) {
    const got = {};
    for (let n = 0; n < 200; n++) { const rounds = deal([], random); const { role } = judge(rounds, play(rounds)); got[role] = (got[role] ?? 0) + 1; }
    console.log(`${name}: ${share(got, 200)}`);
    const right = want.reduce((s, w) => s + (got[w] ?? 0), 0);
    if (right < 190) errors.push(`"${name}" should be ${want.join(' or ')}, but is only ${right / 2}% of the time`);
  }
  // A second play should be made of new scenes wherever there are enough of them.
  const first = deal([], random), second = deal(first.map(r => r.id), random);
  if (second.some(r => first.some(f => f.id === r.id))) errors.push('A second play repeats scenes');
  if (first.length !== ACTS.length * PER_ACT || new Set(first.map(r => r.id)).size !== first.length) errors.push('A play repeats a scene');
  void ROLE_OF;
  console.log(`${SCENARIOS.length} scenes, ${errors.length} errors`);
  for (const e of errors) console.log('  error ', e);
} finally { await server.close(); }
process.exit(errors.length ? 1 : 0);
