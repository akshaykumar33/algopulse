var findMinimumTime = function(strength, k) {
  const n = strength.length;
  const size = 1 << n;
  const dp = new Int32Array(size).fill(1e9);
  dp[0] = 0;
  for (let mask = 0; mask < size; mask++) {
    if (dp[mask] >= 1e9) continue;
    let cnt = 0;
    for (let i = 0; i < n; i++) {
      if (mask & (1 << i)) cnt++;
    }
    const x = 1 + cnt * k;
    for (let i = 0; i < n; i++) {
      if (!(mask & (1 << i))) {
        const t = Math.ceil(strength[i] / x);
        const nxt = mask | (1 << i);
        if (dp[mask] + t < dp[nxt]) dp[nxt] = dp[mask] + t;
      }
    }
  }
  return dp[size - 1];
};
