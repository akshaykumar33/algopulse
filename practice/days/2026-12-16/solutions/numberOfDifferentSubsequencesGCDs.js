var countDifferentSubsequenceGCDs = function(nums) {
  let maxV = 0;
  for (let i = 0; i < nums.length; i++) {
    if (nums[i] > maxV) maxV = nums[i];
  }
  const has = new Uint8Array(maxV + 1);
  for (let i = 0; i < nums.length; i++) has[nums[i]] = 1;
  const gcd = (a, b) => {
    while (b !== 0) { const t = a % b; a = b; b = t; }
    return a;
  };
  let ans = 0;
  for (let g = 1; g <= maxV; g++) {
    let cur = 0;
    for (let m = g; m <= maxV; m += g) {
      if (has[m]) {
        cur = cur === 0 ? m : gcd(cur, m);
        if (cur === g) break;
      }
    }
    if (cur === g) ans++;
  }
  return ans;
};
