var minAbsoluteSumDiff = function(nums1, nums2) {
  const n = nums1.length;
  const MOD = 1000000007;
  const sorted = nums1.slice().sort((a, b) => a - b);
  let total = 0;
  let bestSave = 0;
  for (let i = 0; i < n; i++) {
    const diff = Math.abs(nums1[i] - nums2[i]);
    total += diff;
    const t = nums2[i];
    let lo = 0;
    let hi = n - 1;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (sorted[mid] < t) lo = mid + 1;
      else hi = mid;
    }
    let minD = Math.abs(sorted[lo] - t);
    if (lo > 0) {
      const d2 = Math.abs(sorted[lo - 1] - t);
      if (d2 < minD) minD = d2;
    }
    const save = diff - minD;
    if (save > bestSave) bestSave = save;
  }
  return (total - bestSave) % MOD;
};
