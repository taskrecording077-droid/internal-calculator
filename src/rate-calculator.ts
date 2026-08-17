// rate-calculator.ts
// Computes the final shipping rate for a package, applying any surcharges.
import _ from "lodash";

export function calculateRate(baseCents: number, surchargePercent: number): number {
  const surcharge = baseCents * (surchargePercent / 100);
  return Math.round(baseCents + surcharge);
}
