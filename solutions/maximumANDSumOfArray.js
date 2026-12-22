var maximumANDSum = function(nums, numSlots) {
  const n = nums.length;
  const pow3 = new Int32Array(numSlots + 1);
  pow3[0] = 1;
  for (let i = 1; i <= numSlots; i++) pow3[i] = pow3[i - 1] * 3;
  const total = pow3[numSlots];
  const dp = new Int32Array(total).fill(-1);
  dp[0] = 0;
  let ans = 0;
  for (let mask = 0; mask < total; mask++) {
    const cur = dp[mask];
    if (cur < 0) continue;
    let cnt = 0;
    let tmp = mask;
    for (let j = 0; j < numSlots; j++) {
      cnt += tmp % 3;
      tmp = (tmp / 3) | 0;
    }
    if (cnt === n) {
      if (cur > ans) ans = cur;
      continue;
    }
    if (cnt > n) continue;
    const x = nums[cnt];
    tmp = mask;
    for (let j = 0; j < numSlots; j++) {
      const digit = tmp % 3;
      tmp = (tmp / 3) | 0;
      if (digit < 2) {
        const nmask = mask + pow3[j];
        const nv = cur + (x & (j + 1));
        if (nv > dp[nmask]) dp[nmask] = nv;
      }
    }
  }
  return ans;
};
