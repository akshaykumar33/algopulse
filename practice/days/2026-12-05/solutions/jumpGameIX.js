var maxValue = function(nums) {
  const n = nums.length;
  const prefMax = new Int32Array(n);
  const suffMin = new Int32Array(n);
  prefMax[0] = nums[0];
  for (let i = 1; i < n; i++) prefMax[i] = nums[i] > prefMax[i - 1] ? nums[i] : prefMax[i - 1];
  suffMin[n - 1] = nums[n - 1];
  for (let i = n - 2; i >= 0; i--) suffMin[i] = nums[i] < suffMin[i + 1] ? nums[i] : suffMin[i + 1];
  const ans = new Array(n);
  ans[n - 1] = prefMax[n - 1];
  for (let i = n - 2; i >= 0; i--) {
    ans[i] = prefMax[i] > suffMin[i + 1] ? ans[i + 1] : prefMax[i];
  }
  return ans;
};
