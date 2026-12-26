var findPoisonedDuration = function(timeSeries, duration) {
  const n = timeSeries.length;
  if (n === 0 || duration === 0) return 0;
  let total = 0;
  for (let i = 1; i < n; i++) {
    const gap = timeSeries[i] - timeSeries[i - 1];
    total += gap < duration ? gap : duration;
  }
  return total + duration;
};

if (require.main === module) {
  const tests = [
    { input: [[1, 4], 2], expected: 4 },
    { input: [[1, 2], 2], expected: 3 },
    { input: [[1, 2, 3, 4], 0], expected: 0 }
  ];
  let pass = 0;
  for (const t of tests) {
    const got = findPoisonedDuration(...t.input);
    const ok = got === t.expected;
    if (ok) pass++;
    console.log(ok ? 'PASS' : 'FAIL', t.expected, got);
  }
  console.log(`${pass}/${tests.length}`);
}

module.exports = findPoisonedDuration;
