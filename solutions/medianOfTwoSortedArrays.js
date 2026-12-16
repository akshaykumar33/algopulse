var findMedianSortedArrays = function(nums1, nums2) {
  if (nums1.length > nums2.length) {
    const t = nums1; nums1 = nums2; nums2 = t;
  }
  const m = nums1.length, n = nums2.length;
  let lo = 0, hi = m;
  const half = (m + n + 1) >> 1;
  while (lo <= hi) {
    const i = (lo + hi) >> 1;
    const j = half - i;
    const l1 = i > 0 ? nums1[i - 1] : -1e9;
    const r1 = i < m ? nums1[i] : 1e9;
    const l2 = j > 0 ? nums2[j - 1] : -1e9;
    const r2 = j < n ? nums2[j] : 1e9;
    if (l1 <= r2 && l2 <= r1) {
      const mx = l1 > l2 ? l1 : l2;
      if ((m + n) % 2 === 1) return mx;
      const mn = r1 < r2 ? r1 : r2;
      return (mx + mn) / 2;
    } else if (l1 > r2) {
      hi = i - 1;
    } else {
      lo = i + 1;
    }
  }
  return 0;
};
