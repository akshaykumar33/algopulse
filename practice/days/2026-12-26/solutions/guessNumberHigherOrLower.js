var guessNumber = function(n) {
  let lo = 1;
  let hi = n;
  while (lo <= hi) {
    const mid = lo + Math.floor((hi - lo) / 2);
    const res = guess(mid);
    if (res === 0) return mid;
    if (res < 0) hi = mid - 1;
    else lo = mid + 1;
  }
  return -1;
};

if (require.main === module) {
  let target = 0;
  global.guess = function(num) {
    if (num > target) return -1;
    if (num < target) return 1;
    return 0;
  };
  const testCases = [
    { input: [10, 6], expected: 6 },
    { input: [1, 1], expected: 1 },
    { input: [2, 1], expected: 1 },
    { input: [2147483647, 2147483647], expected: 2147483647 }
  ];
  let passed = 0;
  testCases.forEach((tc, idx) => {
    target = tc.input[1];
    const actual = guessNumber(tc.input[0]);
    const ok = actual === tc.expected;
    if (ok) passed++;
    console.log((ok ? '[PASS]' : '[FAIL]') + ' Test #' + (idx + 1) + ': expected ' + tc.expected + ', got ' + actual);
  });
  console.log('Results: ' + passed + '/' + testCases.length);
  if (passed !== testCases.length) process.exit(1);
}

module.exports = guessNumber;
