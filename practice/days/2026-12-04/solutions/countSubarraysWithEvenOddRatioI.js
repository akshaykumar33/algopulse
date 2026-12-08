var countRatioSubarrays = function(nums, a, b) {
  const n = nums.length;
  let ans = 0;
  for (let l = 0; l < n; l++) {
    let even = 0;
    let odd = 0;
    for (let r = l; r < n; r++) {
      if ((nums[r] & 1) === 0) even++;
      else odd++;
      if (odd > 0 && even * b <= odd * a) ans++;
    }
  }
  return ans;
};
