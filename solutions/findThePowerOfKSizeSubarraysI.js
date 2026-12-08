var resultsArray = function(nums, k) {
  const n = nums.length;
  const ans = new Array(n - k + 1).fill(-1);
  let streak = 1;
  for (let i = 0; i < n; i++) {
    if (i > 0 && nums[i] === nums[i - 1] + 1) streak++;
    else streak = 1;
    if (i >= k - 1 && streak >= k) ans[i - k + 1] = nums[i];
  }
  return ans;
};
