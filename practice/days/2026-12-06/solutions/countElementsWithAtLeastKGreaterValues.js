var countElements = function(nums, k) {
  const n = nums.length;
  if (k === 0) return n;
  nums.sort((a, b) => b - a);
  const thr = nums[k - 1];
  let ans = 0;
  for (let i = 0; i < n; i++) if (nums[i] < thr) ans++;
  return ans;
};
