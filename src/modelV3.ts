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
  // Personal gain can temper credit for helping, but is only adverse in
  // proportion to avoidable harm, rights violations or malicious intent.
  const conflict = Math.min(1, Math.max(malice,
    2 * agency * awareness * Math.max(harm * (1 - necessity), rights)));
  const personal = Math.min(selfInterest, benevolence) + conflict * Math.max(0, selfInterest - benevolence);
  const adverse = 0.75 * Math.max(personal, malice) + 0.25 * Math.min(personal, malice);
  const y = 50 * (1 + benevolence - adverse);
  const culpability = x * agency * awareness * (1 - 0.75 * necessity);
  return {
    x, y, culpability, rights: rights * 100, necessity: necessity * 100,
    light: (100 - culpability + y) / 2,
    malice: 100 * malice, selfInterest: 100 * selfInterest, benevolence: 100 * benevolence,
    benefit: benefit * 100, sacrifice: sacrifice * 100, weight: agency === 0 ? 0 : impact,
  };
}

type Reading = ReturnType<typeof decision>;

// The quiz cites the same evidence that establishes these traits.
export const costlyProtection = (e: Reading) => e.benevolence >= 75 && e.sacrifice >= 75;
export const cruelty = (e: Reading) => e.malice >= 75 && e.x >= 50 && e.culpability > 25;

// Use the same moments for conduct and motive. Kindness in unrelated scenes
// must not turn cruelty into protective violence.
function identity(active: Reading[], total: number) {
  if (active.length < 3) return null;
  // A fully necessary response has at most 25 culpability points.
  const severe = active.filter(e => e.x >= 75 && e.culpability > 25);
  const weight = severe.reduce((sum, e) => sum + e.weight, 0);
  const share = 100 * weight / total;
  const motives = (rows: Reading[], denominator: number) => ({
    malice: rows.reduce((s, e) => s + e.weight * e.malice, 0) / denominator,
    selfInterest: rows.reduce((s, e) => s + e.weight * e.selfInterest, 0) / denominator,
    benevolence: rows.reduce((s, e) => s + e.weight * e.benevolence, 0) / denominator,
  });
  const overall = motives(active, total);
  const duringHarm = weight ? motives(severe, weight) : null;
  // Recurring behaviour needs separate decisions, even for a high-impact scene.
  const protecting = active.filter(e => e.benevolence >= 75);
  const cruel = active.filter(cruelty);
  const establishedCruelty = cruel.length >= 2 || cruel.some(e => e.weight >= 4);
  const evidence = {
    protection: protecting.length,
    costlyProtection: active.filter(costlyProtection).length,
    riskyProtection: protecting.filter(e => e.x >= 75 && e.culpability >= 50).length,
    personalGain: severe.filter(e => e.selfInterest >= 75 && e.benevolence < 50 && e.culpability >= 50).length,
    cruelty: cruel.length,
    infringements: active.filter(e => e.rights >= 50 && e.culpability > 25).length,
    restraint: protecting.filter(e => e.x <= 25).length,
  };
  function label() {
    if (duringHarm && severe.length >= 2 && share >= 50) {
      if (establishedCruelty && duringHarm.malice >= 60) return 'deliberate cruelty';
      if (duringHarm.benevolence >= 50) return 'protective aims, harmful means';
      // Harm as a tool requires a substantial gap between personal gain and cruelty.
      if (duringHarm.selfInterest >= 75 && duringHarm.selfInterest - duringHarm.malice >= 50) {
        return 'instrumental harm';
      }
      if (duringHarm.selfInterest >= 60) return 'harm driven by self-interest';
      return 'mixed motives behind harm';
    }
    if (evidence.costlyProtection >= 2 && establishedCruelty) return 'self-sacrifice and cruelty';
    if (evidence.riskyProtection >= 2) return 'protective aims, harmful means';
    if (evidence.protection >= 2 && evidence.personalGain >= 2) return 'torn between self-interest and care';
    if (evidence.costlyProtection >= 2) return 'self-sacrificing protector';
    if (overall.benevolence >= 75 && overall.malice < 25) return 'protective';
    if (evidence.restraint >= 2 && evidence.personalGain) return 'compassion alongside serious harm';
    if (evidence.protection >= 2 && overall.benevolence > overall.selfInterest) return 'inclined to protect';
    if (overall.selfInterest >= 75 && overall.benevolence < 25) return 'self-interested';
    return 'mixed motives';
  }
  const traits: string[] = [];
  if (evidence.infringements >= 2) traits.push('repeatedly overrides others’ rights');
  if (evidence.costlyProtection >= 2) traits.push('accepts personal sacrifice');
  if (evidence.restraint >= 2) traits.push('often protects without force');
  return { label: label(), traits, evidence, severeShare: share, duringHarm, overall };
}

function journey(events: Reading[], darkExposure: number) {
  const values = events.map(e => e.light);
  if (values.length < 3) return null;
  let peak = 0, low = 0, drop = 0;
  for (const [i, value] of values.entries()) {
    if (value > values[peak]) peak = i;
    if (values[peak] - value > drop) {
      low = i;
      drop = values[peak] - value;
    }
  }
  const last = values[values.length - 1];
  const supportive = (e: Reading) => e.light >= 65 && e.benevolence >= 50;
  const highs = events.map(supportive);
  const recovery = drop >= 30 ? last - values[low] : null;
  const previous = values[values.length - 2];
  let closingRun = 0;
  for (let i = events.length - 1; i >= 0; i--) {
    if (!highs[i]) break;
    closingRun++;
  }
  let darkRun = 0, longestDarkRun = 0;
  for (const v of values) {
    darkRun = v <= 30 ? darkRun + 1 : 0;
    longestDarkRun = Math.max(longestDarkRun, darkRun);
  }
  function pattern() {
    // Avoid inferring an arc from one milder opening scene.
    if (darkExposure >= 75 && !highs.includes(true) && last <= 30) return 'persistently dark';
    // One exceptional rescue followed by one relapse is not a sustained arc.
    // Look across the history, independently of the single largest raw drop.
    let priorHighs = 0, laterLows = 0;
    let establishedFall = false;
    for (const [i, v] of values.entries()) {
      if (highs[i]) priorHighs++;
      if (v <= 30 && priorHighs) {
        laterLows++;
        if (priorHighs >= 2 || laterLows >= 2 || closingRun >= 2) establishedFall = true;
      }
    }
    if (establishedFall) {
      if (closingRun) return closingRun >= 2 ? 'sustained recovery' : 'final reversal';
      return last <= 30 && previous <= 30 ? 'sustained fall' : 'unresolved fall';
    }
    // A story may open in darkness and turn early, without a recorded fall.
    const openingDark = values.findIndex(v => v > 30);
    const later = values.slice(openingDark);
    if (openingDark > 0 && later.length >= 3 && closingRun >= 2 &&
        later.every(v => v >= 65) && highs.slice(openingDark).filter(Boolean).length * 2 > later.length) {
      return openingDark === 1 ? 'recorded shift' : 'early turnaround';
    }
    if (Math.max(...values) - Math.min(...values) < 20) return 'low variation';
    // Both ends need corroboration. A single unusual endpoint cannot set the trend.
    const opening = values.slice(0, 2);
    const ending = values.slice(-2);
    if (closingRun >= 2 && Math.min(...ending) - Math.max(...opening) >= 25) return 'rising';
    if (Math.min(...opening) - Math.max(...ending) >= 25) return 'declining';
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
  const base = identity(active, total);
  // Only count omissions with enough remaining evidence to classify.
  const omissions = active.length > 3 ? active.length : 0;
  const changes = omissions ? active.filter((e, i) =>
    identity(active.filter((_, j) => i !== j), total - e.weight)?.label !== base?.label).length : 0;
  const darkExposure = mean(e => e.light <= 30 ? 100 : 0);
  const values = active.map(e => e.light);
  let span = 0;
  for (const a of active) for (const b of active) {
    span = Math.max(span, Math.hypot(a.x - b.x, a.y - b.y));
  }
  return {
    position: { x: mean(e => e.x), y: mean(e => e.y) },
    identity: base && { ...base, changes, omissions, provisional: !omissions || changes * 3 > omissions },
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
