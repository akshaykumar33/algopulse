var divisibleGame = function(nums) {
  const n = nums.length;
  const MOD = 1000000007;
  let mx = 0;
  for (let i = 0; i < n; i++) if (nums[i] > mx) mx = nums[i];
  const spf = new Int32Array(mx + 1);
  for (let i = 2; i <= mx; i++) {
    if (spf[i] === 0) {
      spf[i] = i;
      if (i * i <= mx) {
        for (let j = i * i; j <= mx; j += i) if (spf[j] === 0) spf[j] = i;
      }
    }
  }
  const pref = new Float64Array(n + 1);
  const pMap = new Map();
  let minVal = Infinity;
  for (let i = 0; i < n; i++) {
    pref[i + 1] = pref[i] + nums[i];
    if (nums[i] < minVal) minVal = nums[i];
    let x = nums[i];
    while (x > 1) {
      const p = spf[x];
      let arr = pMap.get(p);
      if (!arr) { arr = []; pMap.set(p, arr); }
      arr.push(i);
      while (x % p === 0) x = (x / p) | 0;
    }
  }
  const primes = Array.from(pMap.keys()).sort((a, b) => a - b);
  let bestDiff = -minVal;
  let bestK = 2;
  for (let pi = 0; pi < primes.length; pi++) {
    const p = primes[pi];
    const idxs = pMap.get(p);
    let cur = nums[idxs[0]];
    let bestP = cur;
    for (let j = 1; j < idxs.length; j++) {
      const prevI = idxs[j - 1];
      const curI = idxs[j];
      const gap = pref[curI] - pref[prevI + 1];
      cur = Math.max(nums[curI], cur - gap + nums[curI]);
      if (cur > bestP) bestP = cur;
    }
    if (bestP > bestDiff) {
      bestDiff = bestP;
      bestK = p;
    }
  }
  const res = ((bestDiff % MOD) * bestK) % MOD;
  return ((res % MOD) + MOD) % MOD;
};
