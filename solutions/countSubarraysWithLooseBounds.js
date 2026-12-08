var countSubarrays = function(nums, minK, maxK) {
  let run = 0;
  let ans = 0;
  for (let i = 0; i < nums.length; i++) {
    const v = nums[i];
    if (v >= minK && v <= maxK) {
      run++;
      ans += run;
    } else {
      run = 0;
    }
  }
  return ans;
};
