var minBitwiseArray = function(nums) {
  const ans = new Array(nums.length);
  for (let i = 0; i < nums.length; i++) {
    const p = nums[i];
    if (p === 2) {
      ans[i] = -1;
    } else {
      const bit = ((p + 1) & -(p + 1)) >> 1;
      ans[i] = p ^ bit;
    }
  }
  return ans;
};
