var maxSum = function(nums, k, mul) {
  nums.sort((a, b) => b - a);
  let ans = 0;
  for (let i = 0; i < k; i++) {
    const m = mul > i ? mul - i : 1;
    ans += nums[i] * m;
  }
  return ans;
};
