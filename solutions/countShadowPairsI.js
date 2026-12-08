var shadowPairs = function(nums) {
  const stk = [];
  let ans = 0;
  for (let i = 0; i < nums.length; i++) {
    const x = nums[i];
    let lo = 0;
    let hi = stk.length;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (stk[mid] < x) lo = mid + 1;
      else hi = mid;
    }
    ans += lo;
    while (stk.length > 0 && stk[stk.length - 1] > x) stk.pop();
    stk.push(x);
  }
  return ans;
};
