var racecar = function(target) {
  const dp = new Int32Array(target + 1).fill(1e9);
  dp[0] = 0;
  for (let t = 1; t <= target; t++) {
    let k = 1;
    while ((1 << k) - 1 < t) k++;
    if ((1 << k) - 1 === t) {
      dp[t] = k;
      continue;
    }
    dp[t] = k + 1 + dp[(1 << k) - 1 - t];
    for (let j = 0; j < k - 1; j++) {
      const rem = t - ((1 << (k - 1)) - 1) + ((1 << j) - 1);
      const cand = (k - 1) + 1 + j + 1 + dp[rem];
      if (cand < dp[t]) dp[t] = cand;
    }
  }
  return dp[target];
};
