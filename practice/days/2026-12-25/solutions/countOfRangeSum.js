var countRangeSum = function(nums, lower, upper) {
  const n = nums.length;
  const pref = new Array(n + 1);
  pref[0] = 0;
  for (let i = 0; i < n; i++) pref[i + 1] = pref[i] + nums[i];
  const tmp = new Array(n + 1);
  const sortCount = (lo, hi) => {
    if (hi - lo <= 1) return 0;
    const mid = (lo + hi) >> 1;
    let cnt = sortCount(lo, mid) + sortCount(mid, hi);
    let l = mid;
    let r = mid;
    for (let i = lo; i < mid; i++) {
      const pi = pref[i];
      while (l < hi && pref[l] - pi < lower) l++;
      while (r < hi && pref[r] - pi <= upper) r++;
      cnt += r - l;
    }
    let i = lo;
    let j = mid;
    let k = lo;
    while (i < mid && j < hi) {
      if (pref[i] <= pref[j]) tmp[k++] = pref[i++];
      else tmp[k++] = pref[j++];
    }
    while (i < mid) tmp[k++] = pref[i++];
    while (j < hi) tmp[k++] = pref[j++];
    for (let p = lo; p < hi; p++) pref[p] = tmp[p];
    return cnt;
  };
  return sortCount(0, n + 1);
};

module.exports = countRangeSum;
