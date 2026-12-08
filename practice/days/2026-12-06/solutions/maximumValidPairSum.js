var maxValidPairSum = function(nums, k) {
  let maxL = nums[0];
  let ans = -Infinity;
  for (let j = k; j < nums.length; j++) {
    if (nums[j - k] > maxL) maxL = nums[j - k];
    const sum = maxL + nums[j];
    if (sum > ans) ans = sum;
  }
  return ans;
};
