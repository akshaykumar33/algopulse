var find132pattern = function(nums) {
  let third = -Infinity;
  const stk = [];
  for (let i = nums.length - 1; i >= 0; i--) {
    if (nums[i] < third) return true;
    while (stk.length > 0 && nums[i] > stk[stk.length - 1]) {
      third = stk.pop();
    }
    stk.push(nums[i]);
  }
  return false;
};
