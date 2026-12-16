var minCost = function(n, cuts) {
  const arr = [0, ...cuts, n].sort((a, b) => a - b);
  const m = arr.length;
  const dp = Array.from({ length: m }, () => new Int32Array(m));
  for (let len = 2; len < m; len++) {
    for (let i = 0; i + len < m; i++) {
      const j = i + len;
      let best = 1e9;
      for (let k = i + 1; k < j; k++) {
        const cand = dp[i][k] + dp[k][j];
        if (cand < best) best = cand;
      }
      dp[i][j] = best + arr[j] - arr[i];
    }
  }
  return dp[0][m - 1];
};
