var minRemoval = function(nums, k) {
  nums.sort((a, b) => a - b);
  const n = nums.length;
  let l = 0;
  let best = 0;
  for (let r = 0; r < n; r++) {
    while (nums[r] > nums[l] * k) l++;
    if (r - l + 1 > best) best = r - l + 1;
  }
  return n - best;
};
