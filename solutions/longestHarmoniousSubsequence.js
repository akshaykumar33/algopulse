var findLHS = function(nums) {
  const freq = new Map();
  for (let i = 0; i < nums.length; i++) {
    const x = nums[i];
    freq.set(x, (freq.get(x) || 0) + 1);
  }
  let ans = 0;
  for (const [k, v] of freq) {
    const v2 = freq.get(k + 1);
    if (v2 !== undefined && v + v2 > ans) {
      ans = v + v2;
    }
  }
  return ans;
};

if (require.main === module) {
  const testCases = [
    { input: [[1, 3, 2, 2, 5, 2, 3, 7]], expected: 5 },
    { input: [[1, 2, 3, 4]], expected: 2 },
    { input: [[1, 1, 1, 1]], expected: 0 }
  ];
  let passed = 0;
  testCases.forEach((tc, idx) => {
    const actual = findLHS(...tc.input);
    const ok = JSON.stringify(actual) === JSON.stringify(tc.expected);
    if (ok) passed++;
    console.log(`${ok ? '[PASS]' : '[FAIL]'} #${idx + 1}: expected ${tc.expected}, got ${actual}`);
  });
  console.log(`${passed}/${testCases.length} passed`);
}

module.exports = findLHS;
