var minZeroArray = function(nums, queries) {
  const n = nums.length;
  const diff = new Int32Array(n + 1);
  const can = (k) => {
    diff.fill(0);
    for (let i = 0; i < k; i++) {
      const q = queries[i];
      diff[q[0]] += q[2];
      diff[q[1] + 1] -= q[2];
    }
    let cur = 0;
    for (let i = 0; i < n; i++) {
      cur += diff[i];
      if (cur < nums[i]) return false;
    }
    return true;
  };
  let lo = 0;
  let hi = queries.length;
  let ans = -1;
  while (lo <= hi) {
    const mid = (lo + hi) >> 1;
    if (can(mid)) {
      ans = mid;
      hi = mid - 1;
    } else {
      lo = mid + 1;
    }
  }
  return ans;
};
