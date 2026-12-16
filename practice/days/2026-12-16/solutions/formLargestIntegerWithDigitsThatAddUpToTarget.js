var largestNumber = function(cost, target) {
  const dp = new Int32Array(target + 1).fill(-1);
  dp[0] = 0;
  for (let t = 1; t <= target; t++) {
    for (let d = 0; d < 9; d++) {
      if (t >= cost[d] && dp[t - cost[d]] !== -1) {
        const cand = dp[t - cost[d]] + 1;
        if (cand > dp[t]) dp[t] = cand;
      }
    }
  }
  if (dp[target] === -1) return '0';
  let res = '';
  let rem = target;
  for (let d = 8; d >= 0; d--) {
    while (rem >= cost[d] && dp[rem - cost[d]] === dp[rem] - 1) {
      res += String(d + 1);
      rem -= cost[d];
    }
  }
  return res;
};
