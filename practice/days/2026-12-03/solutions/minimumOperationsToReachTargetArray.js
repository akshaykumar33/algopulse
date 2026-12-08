var minOperations = function(nums, target) {
  const s = new Set();
  for (let i = 0; i < nums.length; i++) {
    if (nums[i] !== target[i]) s.add(nums[i]);
  }
  return s.size;
};
