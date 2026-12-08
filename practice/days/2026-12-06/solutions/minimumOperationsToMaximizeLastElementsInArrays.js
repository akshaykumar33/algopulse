var minOperations = function(nums1, nums2) {
  const n = nums1.length;
  const check = (e1, e2, base) => {
    let ops = base;
    for (let i = 0; i < n - 1; i++) {
      const a = nums1[i];
      const b = nums2[i];
      if (a <= e1 && b <= e2) continue;
      if (b <= e1 && a <= e2) ops++;
      else return Infinity;
    }
    return ops;
  };
  const r1 = check(nums1[n - 1], nums2[n - 1], 0);
  const r2 = check(nums2[n - 1], nums1[n - 1], 1);
  const ans = r1 < r2 ? r1 : r2;
  return ans === Infinity ? -1 : ans;
};
