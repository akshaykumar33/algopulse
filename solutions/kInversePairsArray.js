var kInversePairs = function(n, k) {
  const MOD = 1000000007;
  let dp = new Int32Array(k + 1);
  let ndp = new Int32Array(k + 1);
  dp[0] = 1;
  for (let i = 2; i <= n; i++) {
    let sum = 0;
    for (let j = 0; j <= k; j++) {
      sum += dp[j];
      if (j >= i) sum -= dp[j - i];
      if (sum >= MOD) sum -= MOD;
      else if (sum < 0) sum += MOD;
      ndp[j] = sum;
    }
    const tmp = dp;
    dp = ndp;
    ndp = tmp;
  }
  return dp[k];
};

if (require.main === module) {
  const testCases = [
    { input: [3, 0], expected: 1 },
    { input: [3, 1], expected: 2 }
  ];
  let passed = 0;
  testCases.forEach((tc, idx) => {
    const actual = kInversePairs(...tc.input);
    const ok = JSON.stringify(actual) === JSON.stringify(tc.expected);
    if (ok) passed++;
    console.log(`${ok ? '[PASS]' : '[FAIL]'} #${idx + 1}: expected ${tc.expected}, got ${actual}`);
  });
  console.log(`${passed}/${testCases.length} passed`);
}

module.exports = kInversePairs;
