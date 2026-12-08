var missingNumber = function(nums) {
  const n = nums.length;
  let xr = n;
  for (let i = 0; i < n; i++) {
    xr ^= i ^ nums[i];
  }
  return xr;
};
