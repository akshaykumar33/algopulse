var maximumLength = function(nums, k) {
  const n = nums.length;
  const vals = Array.from(new Set(nums)).sort((a, b) => a - b);
  const m = vals.length;
  const idMap = new Map();
  for (let i = 0; i < m; i++) idMap.set(vals[i], i);
  const dp = new Int32Array((k + 1) * m);
  const best = new Int32Array(k + 1);
  for (let i = 0; i < n; i++) {
    const id = idMap.get(nums[i]);
    for (let j = k; j >= 0; j--) {
      const idx = j * m + id;
      let cur = dp[idx] + 1;
      if (j > 0 && best[j - 1] + 1 > cur) cur = best[j - 1] + 1;
      dp[idx] = cur;
      if (cur > best[j]) best[j] = cur;
    }
  }
  return best[k];
};
