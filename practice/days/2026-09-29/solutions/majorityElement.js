var majorityElement = function(nums) {
  let cand = 0;
  let cnt = 0;
  for (let i = 0; i < nums.length; i++) {
    if (cnt === 0) cand = nums[i];
    cnt += nums[i] === cand ? 1 : -1;
  }
  return cand;
};
