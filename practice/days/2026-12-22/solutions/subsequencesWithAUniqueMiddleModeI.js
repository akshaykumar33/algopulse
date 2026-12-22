var subsequencesWithMiddleMode = function(nums) {
  const MOD = 1000000007;
  const n = nums.length;
  const vals = Array.from(new Set(nums)).sort((a, b) => a - b);
  const m = vals.length;
  const idMap = new Map();
  for (let i = 0; i < m; i++) idMap.set(vals[i], i);
  const arr = new Int32Array(n);
  const left = new Int32Array(m);
  const right = new Int32Array(m);
  for (let i = 0; i < n; i++) {
    const id = idMap.get(nums[i]);
    arr[i] = id;
    right[id]++;
  }
  const c2 = (x) => (x * (x - 1)) / 2;
  let ans = 0;
  for (let i = 0; i < n; i++) {
    const x = arr[i];
    right[x]--;
    const L = i;
    const R = n - 1 - i;
    if (L >= 2 && R >= 2) {
      const lx = left[x];
      const rx = right[x];
      const nonXL = L - lx;
      const nonXR = R - rx;
      let total = c2(L) * c2(R);
      total -= c2(nonXL) * c2(nonXR);
      total -= lx * nonXL * c2(nonXR);
      total -= rx * nonXR * c2(nonXL);
      ans = (ans + (total % MOD)) % MOD;
      let sumSameL = 0;
      let sumSameR = 0;
      for (let v = 0; v < m; v++) {
        if (v === x) continue;
        if (left[v] >= 2) sumSameL += c2(left[v]);
        if (right[v] >= 2) sumSameR += c2(right[v]);
      }
      const distL = c2(nonXL) - sumSameL;
      const distR = c2(nonXR) - sumSameR;
      if (lx > 0) {
        let ways = 0;
        for (let a = 0; a < m; a++) {
          if (a === x || left[a] === 0) continue;
          const ra = right[a];
          ways = (ways + left[a] * ((distR - ra * (nonXR - ra)) % MOD)) % MOD;
        }
        ans = (ans + (lx * ways) % MOD) % MOD;
      }
      if (rx > 0) {
        let ways = 0;
        for (let a = 0; a < m; a++) {
          if (a === x || right[a] === 0) continue;
          const la = left[a];
          ways = (ways + right[a] * ((distL - la * (nonXL - la)) % MOD)) % MOD;
        }
        ans = (ans + (rx * ways) % MOD) % MOD;
      }
    }
    left[x]++;
  }
  return ans;
};
