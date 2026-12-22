var maxBalancedSubsequenceSum = function(nums) {
  const n = nums.length;
  const keys = new Float64Array(n);
  const sorted = new Float64Array(n);
  for (let i = 0; i < n; i++) {
    const v = nums[i] - i;
    keys[i] = v;
    sorted[i] = v;
  }
  sorted.sort();
  let m = 1;
  for (let i = 1; i < n; i++) {
    if (sorted[i] !== sorted[m - 1]) sorted[m++] = sorted[i];
  }
  const lowerBound = (target) => {
    let lo = 0;
    let hi = m;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (sorted[mid] < target) lo = mid + 1;
      else hi = mid;
    }
    return lo + 1;
  };
  const bit = new Float64Array(m + 1);
  let ans = -Infinity;
  for (let i = 0; i < n; i++) {
    const rank = lowerBound(keys[i]);
    let best = 0;
    for (let j = rank; j > 0; j -= j & -j) {
      if (bit[j] > best) best = bit[j];
    }
    const cur = nums[i] + best;
    if (cur > ans) ans = cur;
    if (cur > 0) {
      for (let j = rank; j <= m; j += j & -j) {
        if (cur > bit[j]) bit[j] = cur;
      }
    }
  }
  return ans;
};
