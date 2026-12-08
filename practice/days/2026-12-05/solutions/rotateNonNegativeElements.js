var rotateElements = function(nums, k) {
  const vals = [];
  for (let i = 0; i < nums.length; i++) {
    if (nums[i] >= 0) vals.push(nums[i]);
  }
  const m = vals.length;
  if (m === 0) return nums;
  const sh = k % m;
  let j = 0;
  for (let i = 0; i < nums.length; i++) {
    if (nums[i] >= 0) {
      nums[i] = vals[(j + sh) % m];
      j++;
    }
  }
  return nums;
};
