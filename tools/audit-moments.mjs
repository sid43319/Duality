// Run from the repository root. Report sensitivity, never auto-select scenes.
import { createServer } from 'vite';

const server = await createServer({
  server: { middlewareMode: true, hmr: false },
  optimizeDeps: { noDiscovery: true }, appType: 'custom',
});
try {
  const { CHARACTERS } = await server.ssrLoadModule('/src/data/characters.ts');
  const { profileV3 } = await server.ssrLoadModule('/src/data/v3/index.ts');
  const { summarize } = await server.ssrLoadModule('/src/modelV3.ts');
  const rows = [];
  for (const c of CHARACTERS) {
    const p = profileV3(c);
    if (!p) continue;
    const eligible = p.timeline.filter(t => t.reading.weight);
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
