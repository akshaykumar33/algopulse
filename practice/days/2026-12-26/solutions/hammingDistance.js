var hammingDistance = function(x, y) {
  let v = (x ^ y) >>> 0;
  let ans = 0;
  while (v !== 0) {
    v &= v - 1;
    ans++;
  }
  return ans;
};

if (require.main === module) {
  const testCases = [
    { input: [1, 4], expected: 2 },
    { input: [3, 1], expected: 1 },
    { input: [0, 0], expected: 0 }
  ];
  let passed = 0;
  testCases.forEach((tc, idx) => {
    const actual = hammingDistance(...tc.input);
    const ok = actual === tc.expected;
    if (ok) passed++;
    console.log((ok ? '[PASS]' : '[FAIL]') + ' Test #' + (idx + 1) + ': expected ' + tc.expected + ', got ' + actual);
  });
  console.log('Results: ' + passed + '/' + testCases.length);
  if (passed !== testCases.length) process.exit(1);
}

module.exports = hammingDistance;
