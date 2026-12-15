var maximumSum = function(nums) {
  const n = nums.length;
  let ans = 0;

  for (let k = 1; k <= n; k++) {
    let sum = 0;
    for (let t = 1; k * t * t <= n; t++) {
      sum += nums[k * t * t - 1];
    }
    if (sum > ans) ans = sum;
  }

  return ans;
};
