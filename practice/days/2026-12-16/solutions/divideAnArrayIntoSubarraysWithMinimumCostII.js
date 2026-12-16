var minimumCost = function(nums, k, dist) {
  const n = nums.length;
  const need = k - 1;
  const vals = Array.from(new Set(nums.slice(1))).sort((a, b) => a - b);
  const m = vals.length;
  const getRank = (x) => {
    let lo = 0, hi = m - 1;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (vals[mid] >= x) hi = mid;
      else lo = mid + 1;
    }
    return lo + 1;
  };
  const cntBit = new Int32Array(m + 1);
  const sumBit = new Float64Array(m + 1);
  const add = (idx, v, delta) => {
    for (let i = idx; i <= m; i += i & -i) {
      cntBit[i] += delta;
      sumBit[i] += delta * v;
    }
  };
  const kthSum = (target) => {
    let idx = 0, curCnt = 0, curSum = 0;
    let p = 1;
    while (p * 2 <= m) p *= 2;
    for (; p > 0; p >>= 1) {
      const nxt = idx + p;
      if (nxt <= m && curCnt + cntBit[nxt] < target) {
        idx = nxt;
        curCnt += cntBit[nxt];
        curSum += sumBit[nxt];
      }
    }
    return curSum + (target - curCnt) * vals[idx];
  };
  const win = dist + 1;
  for (let i = 1; i <= win && i < n; i++) add(getRank(nums[i]), nums[i], 1);
  let best = kthSum(need);
  for (let i = win + 1; i < n; i++) {
    add(getRank(nums[i]), nums[i], 1);
    add(getRank(nums[i - win]), nums[i - win], -1);
    const cur = kthSum(need);
    if (cur < best) best = cur;
  }
  return nums[0] + best;
};
