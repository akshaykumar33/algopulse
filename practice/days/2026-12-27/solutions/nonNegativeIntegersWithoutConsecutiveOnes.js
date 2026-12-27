var findIntegers = function(n) {
  const fib = new Int32Array(32);
  fib[0] = 1;
  fib[1] = 2;
  for (let i = 2; i < 32; i++) {
    fib[i] = fib[i - 1] + fib[i - 2];
  }
  let ans = 0;
  let prev = 0;
  for (let i = 30; i >= 0; i--) {
    if ((n & (1 << i)) !== 0) {
      ans += fib[i];
      if (prev === 1) return ans;
      prev = 1;
    } else {
      prev = 0;
    }
  }
  return ans + 1;
};

if (require.main === module) {
  const testCases = [
    { input: [5], expected: 5 },
    { input: [1], expected: 2 },
    { input: [2], expected: 3 }
  ];
  let passed = 0;
  testCases.forEach((tc, idx) => {
    const actual = findIntegers(...tc.input);
    const ok = JSON.stringify(actual) === JSON.stringify(tc.expected);
    if (ok) passed++;
    console.log(`${ok ? '[PASS]' : '[FAIL]'} #${idx + 1}: expected ${tc.expected}, got ${actual}`);
  });
  console.log(`${passed}/${testCases.length} passed`);
}

module.exports = findIntegers;
