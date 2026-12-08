var uniqueXorTriplets = function(nums) {
  const n = nums.length;
  if (n < 3) return n;
  let p = 1;
  while (p <= n) p <<= 1;
  return p;
};
