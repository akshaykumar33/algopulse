var strangePrinter = function(s) {
  let t = '';
  for (let i = 0; i < s.length; i++) {
    if (i === 0 || s[i] !== s[i - 1]) t += s[i];
  }
  const n = t.length;
  const dp = Array.from({ length: n }, () => new Int32Array(n));
  for (let i = 0; i < n; i++) dp[i][i] = 1;
  for (let len = 2; len <= n; len++) {
    for (let i = 0; i + len <= n; i++) {
      const j = i + len - 1;
      let best = dp[i][j - 1] + 1;
      for (let k = i; k < j; k++) {
        if (t[k] === t[j]) {
          const val = dp[i][k] + (k + 1 <= j - 1 ? dp[k + 1][j - 1] : 0);
          if (val < best) best = val;
        }
      }
      dp[i][j] = best;
    }
  }
  return dp[0][n - 1];
};

if (require.main === module) {
  const testCases = [
    { input: ['aaabbb'], expected: 2 },
    { input: ['aba'], expected: 2 }
  ];
  let passed = 0;
  testCases.forEach((tc, idx) => {
    const actual = strangePrinter(...tc.input);
    const ok = JSON.stringify(actual) === JSON.stringify(tc.expected);
    if (ok) passed++;
    console.log(`${ok ? '[PASS]' : '[FAIL]'} #${idx + 1}: expected ${tc.expected}, got ${actual}`);
  });
  console.log(`${passed}/${testCases.length} passed`);
}

module.exports = strangePrinter;
