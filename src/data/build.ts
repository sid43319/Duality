import type { Lens, Moment } from '../types';

type Nums = [means: number, ends: number, pressure: number, cost: number, impact: Moment['impact']];
type Lenses = [util: Lens, duty: Lens, virtue: Lens];

/** Compact moment builder: m(title, when, side, [means, ends, pressure, cost, impact], [util, duty, virtue], setup, choice, q, source?). */
export const m = (
  title: string, when: string, side: Moment['side'],
  [means, ends, pressure, cost, impact]: Nums, [util, duty, virtue]: Lenses,
  setup: string, choice: string, q: string, source?: string,
): Moment => ({ title, when, side, means, ends, pressure, cost, impact, util, duty, virtue, setup, choice, q, ...(source ? { source } : {}) });
