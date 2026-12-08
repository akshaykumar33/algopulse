var maximumProduct = function(nums, m) {
  const n = nums.length;
  let minL = nums[0];
  let maxL = nums[0];
  let ans = -Infinity;
  for (let j = m - 1; j < n; j++) {
    const i = j - (m - 1);
    if (nums[i] < minL) minL = nums[i];
    if (nums[i] > maxL) maxL = nums[i];
    const p1 = nums[j] * minL;
    const p2 = nums[j] * maxL;
    if (p1 > ans) ans = p1;
    if (p2 > ans) ans = p2;
  }
  return ans === 0 ? 0 : ans;
};
