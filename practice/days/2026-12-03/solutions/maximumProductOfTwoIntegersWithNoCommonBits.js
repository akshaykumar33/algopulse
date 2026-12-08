var maxProduct = function(nums) {
  let mx = 0;
  for (let i = 0; i < nums.length; i++) {
    if (nums[i] > mx) mx = nums[i];
  }
  let bits = 1;
  while ((1 << bits) <= mx) bits++;
  const size = 1 << bits;
  const full = size - 1;
  const dp = new Int32Array(size);
  for (let i = 0; i < nums.length; i++) {
    const v = nums[i];
    if (v > dp[v]) dp[v] = v;
  }
  for (let b = 0; b < bits; b++) {
    const bit = 1 << b;
    for (let mask = 0; mask < size; mask++) {
      if (mask & bit) {
        const sub = dp[mask ^ bit];
        if (sub > dp[mask]) dp[mask] = sub;
      }
    }
  }
  let ans = 0;
  for (let i = 0; i < nums.length; i++) {
    const v = nums[i];
    const partner = dp[full ^ v];
    if (partner > 0) {
      const prod = v * partner;
      if (prod > ans) ans = prod;
    }
  }
  return ans;
};
