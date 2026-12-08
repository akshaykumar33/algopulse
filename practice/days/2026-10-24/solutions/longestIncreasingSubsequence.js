var lengthOfLIS = function(nums) {
  const tails = [];
  for (let i = 0; i < nums.length; i++) {
    const x = nums[i];
    let l = 0;
    let r = tails.length;
    while (l < r) {
      const m = (l + r) >> 1;
      if (tails[m] < x) l = m + 1;
      else r = m;
    }
    tails[l] = x;
  }
  return tails.length;
};
