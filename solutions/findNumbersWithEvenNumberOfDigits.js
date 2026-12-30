var findNumbers = function(nums) {
  let ans = 0;
  for (let i = 0; i < nums.length; i++) {
    let x = nums[i];
    let digits = 0;
    while (x > 0) {
      x = (x / 10) | 0;
      digits++;
    }
    if ((digits & 1) === 0) ans++;
  }
  return ans;
};
