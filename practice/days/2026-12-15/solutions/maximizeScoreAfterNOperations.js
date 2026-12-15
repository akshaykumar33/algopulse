var maxScore = function(nums) {
  const m = nums.length;
  const gcd = (a, b) => {
    while (b !== 0) {
      const t = a % b;
      a = b;
      b = t;
    }
    return a;
  };

  const g = Array.from({ length: m }, () => new Int32Array(m));
  for (let i = 0; i < m; i++) {
    for (let j = i + 1; j < m; j++) {
      g[i][j] = gcd(nums[i], nums[j]);
    }
  }

  const total = 1 << m;
  const pop = new Int8Array(total);
  for (let mask = 1; mask < total; mask++) {
    pop[mask] = pop[mask >> 1] + (mask & 1);
  }

  const dp = new Int32Array(total);
  for (let mask = 0; mask < total; mask++) {
    if ((pop[mask] & 1) !== 0) continue;
    const op = (pop[mask] >> 1) + 1;
    const base = dp[mask];
    for (let i = 0; i < m; i++) {
      if ((mask & (1 << i)) !== 0) continue;
      for (let j = i + 1; j < m; j++) {
        if ((mask & (1 << j)) !== 0) continue;
        const nmask = mask | (1 << i) | (1 << j);
        const cand = base + op * g[i][j];
        if (cand > dp[nmask]) dp[nmask] = cand;
      }
    }
  }

  return dp[total - 1];
};
