var minScoreTriangulation = function(values) {
  const n = values.length;
  const dp = Array.from({ length: n }, () => new Int32Array(n));
  for (let len = 3; len <= n; len++) {
    for (let i = 0; i + len - 1 < n; i++) {
      const j = i + len - 1;
      let best = Infinity;
      const base = values[i] * values[j];
      for (let k = i + 1; k < j; k++) {
        const cur = dp[i][k] + dp[k][j] + base * values[k];
        if (cur < best) best = cur;
      }
      dp[i][j] = best;
    }
  }
  return dp[0][n - 1];
};
