var poorPigs = function(buckets, minutesToDie, minutesToTest) {
  const states = Math.floor(minutesToTest / minutesToDie) + 1;
  let pigs = 0;
  let cap = 1;
  while (cap < buckets) {
    cap *= states;
    pigs++;
  }
  return pigs;
};

if (require.main === module) {
  const testCases = [
    { input: [4, 15, 15], expected: 2 },
    { input: [4, 15, 30], expected: 2 },
    { input: [1, 1, 1], expected: 0 },
    { input: [125, 1, 4], expected: 3 },
    { input: [1000, 15, 60], expected: 5 }
  ];
  let passed = 0;
  testCases.forEach((tc, idx) => {
    const actual = poorPigs(...tc.input);
    const ok = actual === tc.expected;
    if (ok) passed++;
    console.log((ok ? '[PASS]' : '[FAIL]') + ' Test #' + (idx + 1) + ': expected ' + tc.expected + ', got ' + actual);
  });
  console.log('Results: ' + passed + '/' + testCases.length);
  if (passed !== testCases.length) process.exit(1);
}

module.exports = poorPigs;
