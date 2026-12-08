var minDays = function(n) {
  const dp = new Int32Array(n + 1).fill(1e9);
  dp[0] = 0;
  for (let k = 1; ; k++) {
    const w = (k * (k + 1)) >> 1;
    if (w > n) break;
    const c = k + 1;
    for (let s = w; s <= n; s++) {
      const cand = dp[s - w] + c;
      if (cand < dp[s]) dp[s] = cand;
    }
  }
  return dp[n] - 1;
};
