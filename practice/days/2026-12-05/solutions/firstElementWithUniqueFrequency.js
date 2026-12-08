var firstUniqueFreq = function(nums) {
  const freq = new Map();
  for (let i = 0; i < nums.length; i++) {
    freq.set(nums[i], (freq.get(nums[i]) || 0) + 1);
  }
  const fof = new Map();
  for (const c of freq.values()) {
    fof.set(c, (fof.get(c) || 0) + 1);
  }
  for (let i = 0; i < nums.length; i++) {
    if (fof.get(freq.get(nums[i])) === 1) return nums[i];
  }
  return -1;
};
