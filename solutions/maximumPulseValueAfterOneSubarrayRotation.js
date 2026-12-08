var maxValue = function(nums) {
  const n = nums.length;
  let base = 0;
  const pref = new Float64Array(n + 1);
  for (let i = 0; i < n; i++) {
    const s = (i & 1) === 0 ? 1 : -1;
    base += s * nums[i];
    pref[i + 1] = pref[i] - 2 * s * nums[i];
  }
  let bestDelta = 0;
  const minEnd = [Infinity, Infinity];
  const minStart = [Infinity, Infinity];
  for (let r = 0; r < n; r++) {
    const pr = r & 1;
    const pOpp = pr ^ 1;
    if (minEnd[pr] !== Infinity) {
      const d = pref[r + 1] - minEnd[pr];
      if (d > bestDelta) bestDelta = d;
    }
    if (minStart[pOpp] !== Infinity) {
      const d = pref[r + 1] - minStart[pOpp];
      if (d > bestDelta) bestDelta = d;
    }
    if (pref[r + 1] < minEnd[pr]) minEnd[pr] = pref[r + 1];
    if (pref[r] < minStart[pr]) minStart[pr] = pref[r];
  }
  return base + bestDelta;
};
