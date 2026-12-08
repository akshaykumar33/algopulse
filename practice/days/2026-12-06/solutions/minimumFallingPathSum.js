var minFallingPathSum = function(matrix) {
  const n = matrix.length;
  let dp = matrix[0].slice();
  for (let r = 1; r < n; r++) {
    const ndp = new Array(n);
    for (let c = 0; c < n; c++) {
      let best = dp[c];
      if (c > 0 && dp[c - 1] < best) best = dp[c - 1];
      if (c + 1 < n && dp[c + 1] < best) best = dp[c + 1];
      ndp[c] = matrix[r][c] + best;
    }
    dp = ndp;
  }
  let ans = dp[0];
  for (let c = 1; c < n; c++) if (dp[c] < ans) ans = dp[c];
  return ans;
};
