const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

const MOD = 998244353;

function mul(a, b) {
  const ah = a >>> 15;
  const al = a & 32767;
  return (((ah * b) % MOD) * 32768 + al * b) % MOD;
}

function modPow(base, exp) {
  let res = 1;
  base %= MOD;
  while (exp > 0) {
    if (exp & 1) res = mul(res, base);
    base = mul(base, base);
    exp >>>= 1;
  }
  return res;
}

const output = [];

function solve() {
  if (input.length === 0 || input[0] === '') return;
  const T = parseInt(input[ptr++], 10);
  for (let t = 0; t < T; t++) {
    const n = parseInt(input[ptr++], 10);
    const b = new Int32Array(n);
    for (let i = 0; i < n; i++) {
      b[i] = parseInt(input[ptr++], 10) - 1;
    }
    const remPos = new Int32Array(n + 1);
    const remNeg = new Int32Array(n + 1);
    for (let i = n - 1; i >= 0; i--) {
      remPos[i] = remPos[i + 1] + (b[i] > 0 ? b[i] : 0);
      remNeg[i] = remNeg[i + 1] + (b[i] < 0 ? b[i] : 0);
    }
    const W = 2 * n + 1;
    const dp = new Int32Array((n + 1) * W);
    dp[1 * W + (b[0] + n)] = 1;
    let minS = b[0];
    let maxS = b[0];
    for (let i = 1; i < n; i++) {
      const val = b[i];
      const rp = remPos[i + 1];
      const rn = remNeg[i + 1];
      const sLo = minS > -remPos[i] ? minS : -remPos[i];
      const sHi = maxS < -remNeg[i] ? maxS : -remNeg[i];
      for (let k = i; k >= 1; k--) {
        const base1 = k * W + n;
        const base2 = (k + 1) * W + n;
        for (let s = sLo; s <= sHi; s++) {
          const v = dp[base1 + s];
          if (v === 0) continue;
          const ns = s + val;
          if (ns >= -rp && ns <= -rn) {
            let nv = dp[base2 + ns] + v;
            if (nv >= MOD) nv -= MOD;
            dp[base2 + ns] = nv;
          }
        }
      }
      if (val > 0) maxS += val;
      else minS += val;
    }
    let ans = 0;
    for (let k = 1; k < n; k++) {
      const ways = dp[k * W + n];
      if (ways === 0) continue;
      const trees = mul(modPow(k, n - k - 1), modPow(n - k, k - 1));
      ans = (ans + mul(ways, trees)) % MOD;
    }
    output.push(ans);
  }
}

solve();
console.log(output.join('\n'));
