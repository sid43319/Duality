// Run from the repository root. Report sensitivity, never auto-select scenes.
import { createServer } from 'vite';

const server = await createServer({
  server: { middlewareMode: true, hmr: false },
  cacheDir: 'node_modules/.vite-check', optimizeDeps: { noDiscovery: true }, appType: 'custom',
});
try {
  const { CHARACTERS } = await server.ssrLoadModule('/src/data/characters.ts');
  const { profileV3 } = await server.ssrLoadModule('/src/data/v3/index.ts');
  const { summarize } = await server.ssrLoadModule('/src/modelV3.ts');
  const rows = [];
  // Explicit dependencies avoid guessing from words in the card copy.
  const references = [
    ['snape', 'Lily', 'The prophecy'],
    ['zuko', 'The apology', 'Hiring the assassin'],
  ];
  for (const c of CHARACTERS) {
    const p = profileV3(c);
    if (!p) continue;
    const eligible = p.timeline.filter(t => t.reading.weight);
    for (const [id, card, prerequisite] of references) {
      const titles = eligible.map(t => t.scene.title);
      if (id === c.id && titles.includes(card) && !titles.slice(0, titles.indexOf(card)).includes(prerequisite)) {
        console.warn(id, card, 'missing earlier decision:', prerequisite);
      }
    }
    for (const [name, test] of Object.entries({
      severe: e => e.x >= 75, mild: e => e.x <= 25,
      protective: e => e.benevolence >= 75, personal: e => e.selfInterest >= 75,
    })) {
      const count = eligible.filter(t => test(t.reading)).length;
      if (count > eligible.length * 0.75) console.warn(c.id, name, count + '/' + eligible.length);
    }
    const baseline = p.summary;
    const omissions = eligible.map(({ scene }, i) => {
      const subset = eligible.filter((_, j) => i !== j).map(t => t.reading);
      const s = summarize(subset, p.continuity);
      return {
        title: scene.title,
        shift: Math.hypot(s.position.x - baseline.position.x, s.position.y - baseline.position.y),
        identity: s.identity?.label !== baseline.identity?.label,
        journey: s.journey?.pattern !== baseline.journey?.pattern,
      };
    });
    const largest = omissions.sort((a,b) => b.shift - a.shift)[0];
    rows.push({
      id: c.id, n: eligible.length,
      face: eligible.filter(t => t.scene.side === 'face').length,
      mask: eligible.filter(t => t.scene.side === 'mask').length,
      severe: eligible.filter(t => t.reading.x >= 75).length,
      mild: eligible.filter(t => t.reading.x <= 25).length,
      identityChanges: omissions.filter(o => o.identity).length,
      arcChanges: p.continuity === 'pooled' ? '-' : omissions.filter(o => o.journey).length,
      maxShift: +largest.shift.toFixed(1), omitted: largest.title,
    });
  }
  console.table(rows);
} finally {
  await server.close();
}
