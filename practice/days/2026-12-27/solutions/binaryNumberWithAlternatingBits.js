var hasAlternatingBits = function(n) {
  const x = n ^ (n >>> 1);
  return (x & (x + 1)) === 0;
};

if (require.main === module) {
  const testCases = [
    { input: [5], expected: true },
    { input: [7], expected: false },
    { input: [11], expected: false }
  ];
  let passed = 0;
  testCases.forEach((tc, idx) => {
    const actual = hasAlternatingBits(...tc.input);
    const ok = JSON.stringify(actual) === JSON.stringify(tc.expected);
    if (ok) passed++;
    console.log(`${ok ? '[PASS]' : '[FAIL]'} #${idx + 1}: expected ${tc.expected}, got ${actual}`);
  });
  console.log(`${passed}/${testCases.length} passed`);
}

module.exports = hasAlternatingBits;
