var minDeletionSize = function(strs) {
  const n = strs.length;
  const m = strs[0].length;
  const dp = new Int32Array(m);
  dp.fill(1);
  let best = 1;
  for (let j = 1; j < m; j++) {
    for (let i = 0; i < j; i++) {
      let ok = true;
      for (let r = 0; r < n; r++) {
        if (strs[r][i] > strs[r][j]) {
          ok = false;
          break;
        }
      }
      if (ok && dp[i] + 1 > dp[j]) {
        dp[j] = dp[i] + 1;
      }
    }
    if (dp[j] > best) best = dp[j];
  }
  return m - best;
};

if (require.main === module) {
  const tests = [
    { input: [['babca', 'bbazb']], expected: 3 },
    { input: [['edcba']], expected: 4 },
    { input: [['ghi', 'def', 'abc']], expected: 0 },
    { input: [['a']], expected: 0 }
  ];
  let pass = 0;
  for (let i = 0; i < tests.length; i++) {
    const got = minDeletionSize(...tests[i].input);
    const ok = got === tests[i].expected;
    if (ok) pass++;
    else console.log('FAIL', i + 1, tests[i].expected, got);
  }
  console.log(`deleteColumnsToMakeSortedIii: ${pass}/${tests.length} passed`);
  if (pass !== tests.length) process.exit(1);
}

module.exports = minDeletionSize;
