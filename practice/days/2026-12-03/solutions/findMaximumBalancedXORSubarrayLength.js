var maxBalancedSubarray = function(nums) {
  const first = new Map();
  let xr = 0;
  let bal = 0;
  first.set('0,0', -1);
  let ans = 0;
  for (let i = 0; i < nums.length; i++) {
    xr ^= nums[i];
    bal += (nums[i] & 1) ? 1 : -1;
    const key = xr + ',' + bal;
    const prev = first.get(key);
    if (prev !== undefined) {
      if (i - prev > ans) ans = i - prev;
    } else {
      first.set(key, i);
    }
  }
  return ans;
};
