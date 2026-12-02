import { MINUTE, type Gap } from "./rules.ts";

// presentAt only advances on ticks where you're at the computer, so sleep,
// quitting Helium and walking away all show up as a hole between two ticks.
export interface Ledger {
  presentAt: number | null;
  gaps: Gap[];
}

export const EMPTY_LEDGER: Ledger = { presentAt: null, gaps: [] };

// Ebb wasn't watching before it was installed, so none of that time counts.
export function ledgerAtInstall(now: number): Ledger {
  return { presentAt: now, gaps: [{ start: 0, end: now }] };
}

const TICK_SLACK = 3 * MINUTE;

export function observe(ledger: Ledger, now: number, present: boolean): Ledger {
  if (!present) return ledger;
  const { presentAt } = ledger;
  const missedTicks = presentAt !== null && now - presentAt > TICK_SLACK;
  const gaps = missedTicks ? [...ledger.gaps, { start: presentAt, end: now }] : ledger.gaps;

  return { presentAt: now, gaps };
}

// A gap that ended before the oldest open tab was last seen can't change any verdict.
export function prune(ledger: Ledger, oldestSeen: number): Ledger {
  const gaps = ledger.gaps.filter((gap) => gap.end > oldestSeen);

  return gaps.length === ledger.gaps.length ? ledger : { ...ledger, gaps };
}
