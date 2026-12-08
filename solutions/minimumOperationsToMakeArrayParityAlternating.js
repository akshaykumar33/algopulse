var makeParityAlternating = function(nums) {
  const n = nums.length;
  const solveFor = (startP) => {
    let ops = 0;
    const pts = [];
    for (let i = 0; i < n; i++) {
      const want = (i + startP) & 1;
      const cur = nums[i] & 1;
      if (cur === want) {
        pts.push([nums[i], i]);
      } else {
        ops++;
        pts.push([nums[i] - 1, i]);
        pts.push([nums[i] + 1, i]);
      }
    }
    pts.sort((a, b) => a[0] - b[0]);
    const cnt = new Int32Array(n);
    let covered = 0;
    let l = 0;
    let bestSpan = Infinity;
    for (let r = 0; r < pts.length; r++) {
      const idxR = pts[r][1];
      if (cnt[idxR] === 0) covered++;
      cnt[idxR]++;
      while (covered === n) {
        const span = pts[r][0] - pts[l][0];
        if (span < bestSpan) bestSpan = span;
        const idxL = pts[l][1];
        cnt[idxL]--;
        if (cnt[idxL] === 0) covered--;
        l++;
      }
    }
    return [ops, bestSpan];
  };
  const r0 = solveFor(0);
  const r1 = solveFor(1);
  if (r0[0] !== r1[0]) return r0[0] < r1[0] ? r0 : r1;
  return r0[1] <= r1[1] ? r0 : r1;
};
