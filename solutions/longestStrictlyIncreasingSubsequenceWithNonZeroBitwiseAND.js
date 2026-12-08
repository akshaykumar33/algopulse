var longestSubsequence = function(nums) {
  let ans = 0;
  const tails = [];
  for (let b = 0; b < 30; b++) {
    const bit = 1 << b;
    tails.length = 0;
    for (let i = 0; i < nums.length; i++) {
      const v = nums[i];
      if ((v & bit) === 0) continue;
      let lo = 0, hi = tails.length;
      while (lo < hi) {
        const mid = (lo + hi) >> 1;
        if (tails[mid] < v) lo = mid + 1;
        else hi = mid;
      }
      tails[lo] = v;
    }
    if (tails.length > ans) ans = tails.length;
  }
  return ans;
};
