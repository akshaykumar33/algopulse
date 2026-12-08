var checkArray = function(nums, k) {
  const n = nums.length;
  const diff = new Int32Array(n + 1);
  let cur = 0;
  for (let i = 0; i < n; i++) {
    cur += diff[i];
    const rem = nums[i] - cur;
    if (rem < 0) return false;
    if (rem > 0) {
      if (i + k > n) return false;
      cur += rem;
      diff[i + k] -= rem;
    }
  }
  return true;
};
