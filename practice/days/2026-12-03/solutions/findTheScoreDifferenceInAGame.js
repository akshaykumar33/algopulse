var scoreDifference = function(nums) {
  let active = 0;
  let diff = 0;
  for (let i = 0; i < nums.length; i++) {
    if (nums[i] % 2 !== 0) active ^= 1;
    if (i % 6 === 5) active ^= 1;
    diff += active === 0 ? nums[i] : -nums[i];
  }
  return diff;
};
