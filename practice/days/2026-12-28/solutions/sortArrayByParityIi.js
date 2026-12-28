var sortArrayByParityII = function(nums) {
  const n = nums.length;
  let i = 0;
  let j = 1;
  while (i < n && j < n) {
    while (i < n && (nums[i] & 1) === 0) i += 2;
    while (j < n && (nums[j] & 1) === 1) j += 2;
    if (i < n && j < n) {
      const tmp = nums[i];
      nums[i] = nums[j];
      nums[j] = tmp;
      i += 2;
      j += 2;
    }
  }
  return nums;
};
