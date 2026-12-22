var popcountDepth = function(n, k) {
  if (k === 0) return 1;
  const popcount = (x) => {
    let c = 0;
    while (x > 0) {
      x &= x - 1;
      c++;
    }
    return c;
  };
  const MAXB = 60;
  const depth = new Int32Array(MAXB + 1);
  depth[1] = 0;
  for (let i = 2; i <= MAXB; i++) depth[i] = 1 + depth[popcount(i)];
  const comb = Array.from({ length: MAXB + 1 }, () => new Float64Array(MAXB + 1));
  for (let i = 0; i <= MAXB; i++) {
    comb[i][0] = 1;
    for (let j = 1; j <= i; j++) comb[i][j] = comb[i - 1][j - 1] + comb[i - 1][j];
  }
  const bits = BigInt(n).toString(2);
  const L = bits.length;
  const countExact = (target) => {
    let res = 0;
    let ones = 0;
    for (let i = 0; i < L; i++) {
      if (bits[i] === '1') {
        const rem = target - ones;
        const left = L - 1 - i;
        if (rem >= 0 && rem <= left) res += comb[left][rem];
        ones++;
      }
    }
    if (ones === target) res += 1;
    return res;
  };
  let ans = 0;
  for (let c = 1; c <= L; c++) {
    if (depth[c] === k - 1) ans += countExact(c);
  }
  if (k === 1) ans -= 1;
  return ans;
};
