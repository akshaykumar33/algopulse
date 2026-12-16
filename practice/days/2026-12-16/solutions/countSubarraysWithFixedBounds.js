var countSubarrays = function(nums, minK, maxK) {
  let bad = -1, lastMin = -1, lastMax = -1, ans = 0;
  for (let i = 0; i < nums.length; i++) {
    const x = nums[i];
    if (x < minK || x > maxK) bad = i;
    if (x === minK) lastMin = i;
    if (x === maxK) lastMax = i;
    const mn = lastMin < lastMax ? lastMin : lastMax;
    if (mn > bad) ans += mn - bad;
  }
  return ans;
};
