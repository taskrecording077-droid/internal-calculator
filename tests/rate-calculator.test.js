// rate-calculator.test.js
// Plain Node test — no framework dependency, run with `node tests/rate-calculator.test.js`.

function calculateRate(baseCents, surchargePercent) {
  const surcharge = baseCents * (surchargePercent / 100);
  return Math.round(baseCents + surcharge);
}

const cases = [
  { base: 1000, surcharge: 5, expected: 1050 },
  { base: 999, surcharge: 7.5, expected: 1074 },  // 999 * 1.075 = 1073.925 -> rounds to 1074
  { base: 2500, surcharge: 0, expected: 2500 },
  { base: 333, surcharge: 12.5, expected: 375 },  // 333 * 1.125 = 374.625 -> rounds to 375
];

let failures = 0;
for (const c of cases) {
  const result = calculateRate(c.base, c.surcharge);
  const pass = result === c.expected;
  if (!pass) failures++;
  console.log(
    `${pass ? "PASS" : "FAIL"}: calculateRate(${c.base}, ${c.surcharge}) = ${result} (expected ${c.expected})`
  );
}

if (failures > 0) {
  console.error(`\n${failures} test(s) failed.`);
  process.exit(1);
} else {
  console.log(`\nAll ${cases.length} tests passed.`);
  process.exit(0);
}
