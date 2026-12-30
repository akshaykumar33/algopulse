var maxValueAfterReverse = function(nums) {
  const n = nums.length;
  let base = 0;
  let edgeGain = 0;
  let lowMax = -Infinity;
  let highMin = Infinity;

  for (let i = 0; i < n - 1; i++) {
    const a = nums[i];
    const b = nums[i + 1];
    const diff = Math.abs(a - b);
    base += diff;
    const g1 = Math.abs(nums[0] - b) - diff;
    const g2 = Math.abs(nums[n - 1] - a) - diff;
    if (g1 > edgeGain) edgeGain = g1;
    if (g2 > edgeGain) edgeGain = g2;
    const mn = a < b ? a : b;
    const mx = a > b ? a : b;
    if (mn > lowMax) lowMax = mn;
    if (mx < highMin) highMin = mx;
  }

  const midGain = (lowMax - highMin) * 2;
  const bestGain = midGain > edgeGain ? midGain : edgeGain;
  return base + bestGain;
};
