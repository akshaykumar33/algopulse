var longestIncreasingPath = function(matrix) {
  const m = matrix.length;
  const n = matrix[0].length;
  const memo = new Int32Array(m * n);
  const dirs = [1, 0, -1, 0, 1];

  function dfs(r, c) {
    const idx = r * n + c;
    if (memo[idx] !== 0) return memo[idx];
    let best = 1;
    const val = matrix[r][c];
    for (let d = 0; d < 4; d++) {
      const nr = r + dirs[d];
      const nc = c + dirs[d + 1];
      if (nr >= 0 && nr < m && nc >= 0 && nc < n && matrix[nr][nc] > val) {
        const len = 1 + dfs(nr, nc);
        if (len > best) best = len;
      }
    }
    memo[idx] = best;
    return best;
  }

  let ans = 0;
  for (let r = 0; r < m; r++) {
    for (let c = 0; c < n; c++) {
      const len = dfs(r, c);
      if (len > ans) ans = len;
    }
  }
  return ans;
};

if (require.main === module) {
  const testCases = [
    { input: [[[9, 9, 4], [6, 6, 8], [2, 1, 1]]], expected: 4 },
    { input: [[[3, 4, 5], [3, 2, 6], [2, 2, 1]]], expected: 4 },
    { input: [[[1]]], expected: 1 }
  ];
  let passed = 0;
  testCases.forEach((tc, idx) => {
    const actual = longestIncreasingPath(...tc.input);
    const ok = JSON.stringify(actual) === JSON.stringify(tc.expected);
    if (ok) passed++;
    console.log((ok ? '[PASS]' : '[FAIL]') + ' Test #' + (idx + 1) + ': expected ' + JSON.stringify(tc.expected) + ', got ' + JSON.stringify(actual));
  });
  console.log('Results: ' + passed + '/' + testCases.length);
  if (passed !== testCases.length) process.exit(1);
}

module.exports = longestIncreasingPath;
