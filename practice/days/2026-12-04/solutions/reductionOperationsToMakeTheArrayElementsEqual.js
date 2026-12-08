var reductionOperations = function(nums) {
  nums.sort((a, b) => a - b);
  let ans = 0;
  let ops = 0;
  for (let i = 1; i < nums.length; i++) {
    if (nums[i] > nums[i - 1]) ops++;
    ans += ops;
  }
  return ans;
};
