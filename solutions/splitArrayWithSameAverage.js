var splitArraySameAverage = function(nums) {
  const n = nums.length;
  if (n === 1) return false;
  let total = 0;
  for (let i = 0; i < n; i++) total += nums[i];
  const m = n >> 1;
  const left = Array.from({ length: m + 1 }, () => new Set());
  left[0].add(0);
  for (let i = 0; i < m; i++) {
    const x = nums[i];
    for (let k = i; k >= 0; k--) {
      for (const s of left[k]) left[k + 1].add(s + x);
    }
  }
  const rLen = n - m;
  const right = Array.from({ length: rLen + 1 }, () => new Set());
  right[0].add(0);
  for (let i = m; i < n; i++) {
    const x = nums[i];
    for (let k = i - m; k >= 0; k--) {
      for (const s of right[k]) right[k + 1].add(s + x);
    }
  }
  for (let k = 1; k <= (n >> 1); k++) {
    if ((total * k) % n !== 0) continue;
    const target = (total * k) / n;
    for (let lk = 0; lk <= k && lk <= m; lk++) {
      const rk = k - lk;
      if (rk > rLen) continue;
      for (const ls of left[lk]) {
        if (right[rk].has(target - ls)) return true;
      }
    }
  }
  return false;
};
