import { CAST, ROLES, ROLE_OF, type Role } from '../data/roles';

/**
 * The order people sort in, best known first and mixed so it never hints at our own answer.
 * It is also the order of the digits in a shared link, so only ever add new characters at the end.
 */
export const ORDER = ['anakin', 'joker', 'harry', 'zuko', 'wolverine', 'snape', 'peter', 'lelouch', 'palpatine', 'bruce',
  'hermione', 'magneto', 'aang', 'draco', 'luke', 'azula', 'matt', 'voldemort', 'obiwan', 'ayanokoji',
  'dumbledore', 'harvey', 'katara', 'fisk', 'ron', 'mystique', 'iroh', 'frank', 'yoda', 'norman',
  'clark', 'maul', 'gwen', 'suzaku', 'xavier', 'lex', 'mace', 'kushida', 'eddie', 'euphemia',
  'dooku', 'chloe', 'horikita', 'grievous', 'kallen', 'lana', 'jonathan', 'kei', 'shirley', 'ichinose',
  // Added later. Always at the end, so links people already shared keep working.
  'ahsoka', 'toph', 'selina', 'alfred', 'elektra'];

/** Lightest row first, the same as everywhere else. */
export const ROWS = Object.keys(ROLES) as Role[];
/** 'skip' means they do not know the character. Anyone missing has not been sorted yet. */
export type TierList = Record<string, Role | 'skip'>;

/** One digit each: 0 not sorted, 1 to 8 a row, 9 not known. */
export const encode = (list: TierList) => ORDER.map(id =>
  !list[id] ? 0 : list[id] === 'skip' ? 9 : ROWS.indexOf(list[id]) + 1).join('').replace(/0+$/, '');

/** Null for anything that is not a list, such as a link somebody cut short to nothing. */
export function decode(code: string | null | undefined): TierList | null {
  if (!code || !/^\d+$/.test(code)) return null;
  const list: TierList = {};
  [...code].slice(0, ORDER.length).forEach((digit, i) => {
    if (digit !== '0') list[ORDER[i]] = digit === '9' ? 'skip' : ROWS[+digit - 1];
  });
  return sorted(list).length ? list : null;
}

export const OURS: TierList = Object.fromEntries(CAST.map(([id]) => [id, ROLE_OF[id]]));
export const sorted = (list: TierList) => ORDER.filter(id => list[id] && list[id] !== 'skip');

/** Everyone both people sorted, biggest disagreement first. A gap above 0 means you were harsher. */
export function compare(mine: TierList, other: TierList) {
  const both = sorted(mine).filter(id => other[id] && other[id] !== 'skip').map(id => {
    const [a, b] = [mine[id] as Role, other[id] as Role];
    return { id, mine: a, other: b, gap: ROWS.indexOf(a) - ROWS.indexOf(b) };
  });
  return {
    total: both.length,
    same: both.filter(c => !c.gap).length,
    lean: both.reduce((sum, c) => sum + c.gap, 0) / (both.length || 1),
    apart: both.filter(c => c.gap).sort((a, b) => Math.abs(b.gap) - Math.abs(a.gap)),
  };
}
