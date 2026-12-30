var jobScheduling = function(startTime, endTime, profit) {
  const n = startTime.length;
  const order = Array.from({ length: n }, (_, i) => i);
  order.sort((a, b) => endTime[a] - endTime[b]);
  const ends = new Int32Array(n);
  const dp = new Int32Array(n + 1);
  for (let i = 0; i < n; i++) {
    const idx = order[i];
    const s = startTime[idx];
    const e = endTime[idx];
    const p = profit[idx];
    ends[i] = e;
    let lo = 0;
    let hi = i;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (ends[mid] <= s) lo = mid + 1;
      else hi = mid;
    }
    const take = dp[lo] + p;
    dp[i + 1] = take > dp[i] ? take : dp[i];
  }
  return dp[n];
};
