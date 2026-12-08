var minOperations = function(nums1, nums2) {
  const n = nums1.length;
  const target = nums2[n];
  let total = 1;
  let extra = Infinity;
  for (let i = 0; i < n; i++) {
    const a = nums1[i];
    const b = nums2[i];
    const lo = a < b ? a : b;
    const hi = a > b ? a : b;
    total += hi - lo;
    let d = 0;
    if (target < lo) d = lo - target;
    else if (target > hi) d = target - hi;
    if (d < extra) extra = d;
  }
  return total + extra;
};
