// Calibration only. See SCORING.md for anchors and interpretation.
export type Ratings = [
  harm: number, benefit: number, selfInterest: number, benevolence: number, malice: number,
  agency: number, necessity: number, awareness: number, sacrifice: number, rights: number,
];

export function decision(ratings: Ratings, impact: number) {
  if (ratings.length !== 10 || ratings.some(n => !Number.isInteger(n) || n < 0 || n > 4)
    || !Number.isInteger(impact) || impact < 1 || impact > 5) {
    throw new RangeError('Expected ten integer ratings 0..4 and impact 1..5');
  }
  const [harm, benefit, selfInterest, benevolence, malice, agency, necessity, awareness, sacrifice, rights]
    = ratings.map(n => n / 4);
  const x = 100 * Math.max(harm, rights);
  // Keep the stronger motive dominant without losing the weaker one at saturation.
  const adverse = 0.75 * Math.max(selfInterest, malice) + 0.25 * Math.min(selfInterest, malice);
  const y = 50 * (1 + benevolence - adverse);
  const culpability = x * agency * awareness * (1 - 0.75 * necessity);
  return {
    x, y, culpability, light: (100 - culpability + y) / 2,
    malice: 100 * malice, selfInterest: 100 * selfInterest, benevolence: 100 * benevolence,
    benefit: benefit * 100, sacrifice: sacrifice * 100, weight: agency === 0 ? 0 : impact,
  };
}

type Reading = ReturnType<typeof decision>;

function journey(events: Reading[], darkExposure: number) {
  const values = events.map(e => e.light);
  if (values.length < 3) return null;
  let peak = 0, from = 0, low = 0, drop = 0;
  for (const [i, value] of values.entries()) {
    if (value > values[peak]) peak = i;
    if (values[peak] - value > drop) {
      from = peak;
      low = i;
      drop = values[peak] - value;
    }
  }
  const last = values[values.length - 1];
  const change = last - values[0];
  const recovery = drop >= 30 ? last - values[low] : null;
  const previous = values[values.length - 2];
  let closingRun = 0;
  for (let i = events.length - 1; i >= 0; i--) {
    if (events[i].light < 65 || events[i].benevolence < 50) break;
    closingRun++;
  }
  let darkRun = 0, longestDarkRun = 0;
  for (const v of values) {
    darkRun = v <= 30 ? darkRun + 1 : 0;
    longestDarkRun = Math.max(longestDarkRun, darkRun);
  }
  function pattern() {
    // Avoid inferring an arc from one milder opening scene.
    if (darkExposure >= 75 && values[peak] < 65 && last <= 30) return 'persistently dark';
    if (drop >= 30 && values[from] >= 65 && values[low] <= 30) {
      if (closingRun) return closingRun >= 2 ? 'sustained recovery' : 'final reversal';
      return last <= 30 && previous <= 30 ? 'sustained fall' : 'unresolved fall';
    }
    if (Math.max(...values) - Math.min(...values) < 20) return 'low variation';
    if (change >= 25) return 'rising';
    if (change <= -25) return 'declining';
    return 'mixed';
  }
  return { pattern: pattern(), closingRun, longestDarkRun, drop, recovery,
    recoveryPercent: recovery === null ? null : 100 * recovery / drop };
}

export function summarize(events: Reading[], continuity: 'single' | 'pooled' = 'single') {
  const active = events.filter(e => e.weight > 0);
  if (!active.length) return null;
  const total = active.reduce((sum, e) => sum + e.weight, 0);
  const mean = (f: (e: Reading) => number) =>
    active.reduce((sum, e) => sum + e.weight * f(e), 0) / total;
  const centre = mean(e => e.light);
  const darkExposure = mean(e => e.light <= 30 ? 100 : 0);
  const values = active.map(e => e.light);
  let span = 0;
  for (const a of active) for (const b of active) {
    span = Math.max(span, Math.hypot(a.x - b.x, a.y - b.y));
  }
  return {
    position: { x: mean(e => e.x), y: mean(e => e.y) },
    malice: mean(e => e.malice), selfInterest: mean(e => e.selfInterest),
    // Share of harmful conduct paired with an explicit aim to help.
    harmfulProtection: mean(e => e.x >= 75 && e.benevolence >= 75 ? 100 : 0),
    benefit: mean(e => e.benefit), sacrifice: mean(e => e.sacrifice),
    range: Math.max(...values) - Math.min(...values),
    variability: Math.sqrt(mean(e => (e.light - centre) ** 2)),
    compassSpan: span / Math.SQRT2,
    darkExposure,
    journey: continuity === 'single' ? journey(active, darkExposure) : null,
  };
}
