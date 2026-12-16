var minChanges = function(nums, k) {
  const n = nums.length;
  const M = 1024;
  let dp = new Int32Array(M).fill(1e9);
  dp[0] = 0;
  for (let i = 0; i < k; i++) {
    const cnt = new Map();
    let sz = 0;
    for (let j = i; j < n; j += k) {
      cnt.set(nums[j], (cnt.get(nums[j]) || 0) + 1);
      sz++;
    }
    let minPrev = 1e9;
    for (let x = 0; x < M; x++) {
      if (dp[x] < minPrev) minPrev = dp[x];
    }
    const ndp = new Int32Array(M).fill(minPrev + sz);
    for (const [val, c] of cnt) {
      for (let x = 0; x < M; x++) {
        const cand = dp[x ^ val] + sz - c;
        if (cand < ndp[x]) ndp[x] = cand;
      }
    }
    dp = ndp;
  }
  return dp[0];
};
