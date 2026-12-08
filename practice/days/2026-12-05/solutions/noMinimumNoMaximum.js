const fs = require('fs');
const toks = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

function modPow(b, e, mod) {
  let res = 1n;
  let x = BigInt(b) % mod;
  let p = BigInt(e);
  while (p > 0n) {
    if (p & 1n) res = (res * x) % mod;
    x = (x * x) % mod;
    p >>= 1n;
  }
  return res;
}

function solve() {
  if (!toks[0]) return;
  const MOD = 1000000007n;
  const PHI = 1000000006;
  const NMAX = 5005;
  const T = parseInt(toks[ptr++], 10);
  const tests = [];
  let maxN = 0;
  for (let t = 0; t < T; t++) {
    const n = parseInt(toks[ptr++], 10);
    const k = parseInt(toks[ptr++], 10);
    const a = new Int32Array(n);
    for (let i = 0; i < n; i++) a[i] = parseInt(toks[ptr++], 10);
    if (n > maxN) maxN = n;
    tests.push({ n, k, a });
  }
  const stride = maxN + 1;
  const C = new Int32Array((maxN + 1) * stride);
  for (let i = 0; i <= maxN; i++) {
    C[i * stride] = 1;
    for (let j = 1; j <= i; j++) {
      let s = C[(i - 1) * stride + j - 1] + C[(i - 1) * stride + j];
      if (s >= PHI) s -= PHI;
      C[i * stride + j] = s;
    }
  }
  const out = [];
  for (let t = 0; t < T; t++) {
    const { n, k, a } = tests[t];
    a.sort();
    const tot = C[(n - 1) * stride + (k - 1)];
    let ans = 1n;
    for (let i = 0; i < n; i++) {
      const asMin = n - 1 - i >= k - 1 ? C[(n - 1 - i) * stride + (k - 1)] : 0;
      const asMax = i >= k - 1 ? C[i * stride + (k - 1)] : 0;
      let e = tot - asMin - asMax;
      e %= PHI;
      if (e < 0) e += PHI;
      if (e > 0) ans = (ans * modPow(a[i], e, MOD)) % MOD;
    }
    out.push(ans.toString());
  }
  console.log(out.join('\n'));
}

solve();
