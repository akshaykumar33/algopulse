var maxCount = function(m, n, ops) {
  let minA = m;
  let minB = n;
  for (let i = 0; i < ops.length; i++) {
    if (ops[i][0] < minA) minA = ops[i][0];
    if (ops[i][1] < minB) minB = ops[i][1];
  }
  return minA * minB;
};

if (require.main === module) {
  const testCases = [
    { input: [3, 3, [[2, 2], [3, 3]]], expected: 4 },
    { input: [3, 3, [[2, 2], [3, 3], [3, 3], [3, 3], [2, 2], [3, 3], [3, 3], [3, 3], [2, 2], [3, 3], [3, 3], [3, 3]]], expected: 4 },
    { input: [3, 3, []], expected: 9 }
  ];
  let passed = 0;
  testCases.forEach((tc, idx) => {
    const actual = maxCount(...tc.input);
    const ok = JSON.stringify(actual) === JSON.stringify(tc.expected);
    if (ok) passed++;
    console.log(`${ok ? '[PASS]' : '[FAIL]'} #${idx + 1}: expected ${tc.expected}, got ${actual}`);
  });
  console.log(`${passed}/${testCases.length} passed`);
}

module.exports = maxCount;
