var containsNearbyDuplicate = function(nums, k) {
  const last = new Map();
  for (let i = 0; i < nums.length; i++) {
    const v = nums[i];
    if (last.has(v) && i - last.get(v) <= k) return true;
    last.set(v, i);
  }
  return false;
};

module.exports = containsNearbyDuplicate;
