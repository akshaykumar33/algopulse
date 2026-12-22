var countRatioSubarrays = function(nums, a, b) {
  const n = nums.length;
  const pref = new Float64Array(n + 1);
  const sorted = new Float64Array(n + 1);
  for (let i = 0; i < n; i++) {
    const v = pref[i] + ((nums[i] & 1) === 0 ? b : -a);
    pref[i + 1] = v;
    sorted[i + 1] = v;
  }
  sorted.sort();
  let m = 1;
  for (let i = 1; i <= n; i++) {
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
  const bit = new Int32Array(m + 1);
  let ans = 0;
  for (let i = 0; i <= n; i++) {
    const rank = lowerBound(pref[i]);
    let less = 0;
    for (let j = rank - 1; j > 0; j -= j & -j) less += bit[j];
    ans += i - less;
    for (let j = rank; j <= m; j += j & -j) bit[j]++;
  }
  return ans;
};
