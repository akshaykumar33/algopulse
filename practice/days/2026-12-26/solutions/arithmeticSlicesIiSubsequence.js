var numberOfArithmeticSlices = function(nums) {
  const n = nums.length;
  const dp = Array.from({ length: n }, () => new Map());
  let ans = 0;
  for (let i = 0; i < n; i++) {
    const mapI = dp[i];
    for (let j = 0; j < i; j++) {
      const diff = nums[i] - nums[j];
      const cnt = dp[j].get(diff) || 0;
      ans += cnt;
      mapI.set(diff, (mapI.get(diff) || 0) + cnt + 1);
    }
  }
  return ans;
};

if (require.main === module) {
  const testCases = [
    { input: [[2, 4, 6, 8, 10]], expected: 7 },
    { input: [[7, 7, 7, 7, 7]], expected: 16 },
    { input: [[1, 2]], expected: 0 }
  ];
  let passed = 0;
  testCases.forEach((tc, idx) => {
    const actual = numberOfArithmeticSlices(...tc.input);
    const ok = actual === tc.expected;
    if (ok) passed++;
    console.log((ok ? '[PASS]' : '[FAIL]') + ' Test #' + (idx + 1) + ': expected ' + tc.expected + ', got ' + actual);
  });
  console.log('Results: ' + passed + '/' + testCases.length);
  if (passed !== testCases.length) process.exit(1);
}

module.exports = numberOfArithmeticSlices;
