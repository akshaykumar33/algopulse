var maximumTotalDamage = function(power) {
  power.sort((a, b) => a - b);
  const vals = [];
  const sums = [];
  for (let i = 0; i < power.length; i++) {
    const v = power[i];
    if (vals.length === 0 || vals[vals.length - 1] !== v) {
      vals.push(v);
      sums.push(v);
    } else {
      sums[sums.length - 1] += v;
    }
  }
  const m = vals.length;
  const dp = new Array(m).fill(0);
  let j = 0;
  let bestPrev = 0;
  for (let i = 0; i < m; i++) {
    while (j < i && vals[j] < vals[i] - 2) {
      if (dp[j] > bestPrev) bestPrev = dp[j];
      j++;
    }
    const take = bestPrev + sums[i];
    const skip = i > 0 ? dp[i - 1] : 0;
    dp[i] = take > skip ? take : skip;
  }
  return dp[m - 1];
};
