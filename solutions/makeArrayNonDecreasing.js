var maximumPossibleSize = function(nums) {
  let ans = 0;
  let curMax = 0;
  for (let i = 0; i < nums.length; i++) {
    if (nums[i] >= curMax) {
      curMax = nums[i];
      ans++;
    }
  }
  return ans;
};
