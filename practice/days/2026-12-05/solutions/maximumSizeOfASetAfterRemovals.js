var maximumSetSize = function(nums1, nums2) {
  const n = nums1.length;
  const s1 = new Set(nums1);
  const s2 = new Set(nums2);
  let common = 0;
  for (const v of s1) if (s2.has(v)) common++;
  const u = s1.size + s2.size - common;
  const h = n >> 1;
  return Math.min(Math.min(s1.size, h) + Math.min(s2.size, h), u);
};
