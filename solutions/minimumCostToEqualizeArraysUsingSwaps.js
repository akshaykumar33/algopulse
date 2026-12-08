var minCost = function(nums1, nums2) {
  const diff = new Map();
  for (let i = 0; i < nums1.length; i++) {
    diff.set(nums1[i], (diff.get(nums1[i]) || 0) + 1);
    diff.set(nums2[i], (diff.get(nums2[i]) || 0) - 1);
  }
  let swaps = 0;
  for (const d of diff.values()) {
    if (d % 2 !== 0) return -1;
    if (d > 0) swaps += d / 2;
  }
  return swaps;
};
