var findKthNumber = function(n, k) {
  function countSteps(prefix) {
    let steps = 0;
    let first = prefix;
    let last = prefix + 1;
    while (first <= n) {
      steps += Math.min(n + 1, last) - first;
      first *= 10;
      last *= 10;
    }
    return steps;
  }

  let cur = 1;
  k--;
  while (k > 0) {
    const steps = countSteps(cur);
    if (steps <= k) {
      cur++;
      k -= steps;
    } else {
      cur *= 10;
      k--;
    }
  }
  return cur;
};

if (require.main === module) {
  const testCases = [
    { input: [13, 2], expected: 10 },
    { input: [1, 1], expected: 1 },
    { input: [100, 10], expected: 17 },
    { input: [1000000000, 1000000000], expected: 999999999 }
  ];
  let passed = 0;
  testCases.forEach((tc, idx) => {
    const actual = findKthNumber(...tc.input);
    const ok = actual === tc.expected;
    if (ok) passed++;
    console.log((ok ? '[PASS]' : '[FAIL]') + ' Test #' + (idx + 1) + ': expected ' + tc.expected + ', got ' + actual);
  });
  console.log('Results: ' + passed + '/' + testCases.length);
  if (passed !== testCases.length) process.exit(1);
}

module.exports = findKthNumber;
