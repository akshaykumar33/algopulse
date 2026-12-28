var minDeletionSize = function(strs) {
  const rows = strs.length;
  const cols = strs[0].length;
  let ans = 0;
  for (let c = 0; c < cols; c++) {
    for (let r = 1; r < rows; r++) {
      if (strs[r][c] < strs[r - 1][c]) {
        ans++;
        break;
      }
    }
  }
  return ans;
};

if (require.main === module) {
  const tests = [
    { input: [['cba', 'daf', 'ghi']], expected: 1 },
    { input: [['a', 'b']], expected: 0 },
    { input: [['zyx', 'wvu', 'tsr']], expected: 3 }
  ];
  let pass = 0;
  for (let i = 0; i < tests.length; i++) {
    const got = minDeletionSize(...tests[i].input);
    const ok = got === tests[i].expected;
    if (ok) pass++;
    else console.log('FAIL', i + 1, tests[i].expected, got);
  }
  console.log(`deleteColumnsToMakeSorted: ${pass}/${tests.length} passed`);
  if (pass !== tests.length) process.exit(1);
}

module.exports = minDeletionSize;
