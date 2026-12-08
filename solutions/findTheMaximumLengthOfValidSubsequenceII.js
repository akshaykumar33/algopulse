var maximumLength = function(nums, k) {
  const dp = new Int32Array(k * k);
  let ans = 0;
  for (let i = 0; i < nums.length; i++) {
    const cur = nums[i] % k;
    const base = cur * k;
    for (let prev = 0; prev < k; prev++) {
      const v = dp[prev * k + cur] + 1;
      dp[base + prev] = v;
      if (v > ans) ans = v;
    }
  }
  return ans;
};
