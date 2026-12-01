const fs = require('fs');
const tokens = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;
const MOD = 1000000007n;

function modPow(base, exp) {
  let res = 1n;
  let b = base % MOD;
  let e = exp;
  while (e > 0n) {
    if (e & 1n) res = (res * b) % MOD;
    b = (b * b) % MOD;
    e >>= 1n;
  }
  return res;
}

function solve() {
  if (!tokens[0]) return;
  const MAXN = 100000;
  const fact = new Array(MAXN + 1);
  const invFact = new Array(MAXN + 1);
  fact[0] = 1n;
  for (let i = 1; i <= MAXN; i++) fact[i] = (fact[i - 1] * BigInt(i)) % MOD;
  invFact[MAXN] = modPow(fact[MAXN], MOD - 2n);
  for (let i = MAXN - 1; i >= 0; i--) invFact[i] = (invFact[i + 1] * BigInt(i + 1)) % MOD;
  const nCr = (n, r) => (((fact[n] * invFact[r]) % MOD) * invFact[n - r]) % MOD;
  const T = parseInt(tokens[ptr++], 10);
  const out = [];
  for (let tc = 0; tc < T; tc++) {
    const n = parseInt(tokens[ptr++], 10);
    const k = parseInt(tokens[ptr++], 10);
    let zeros = 0;
    for (let i = 0; i < n; i++) {
      if (parseInt(tokens[ptr++], 10) === 0) zeros++;
    }
    const m = n - zeros;
    let ans = 0n;
    const lim = m < k ? m : k;
    if (zeros > 0) {
      for (let r = 0; r <= lim; r++) {
        ans = (ans + nCr(m, r)) % MOD;
      }
    } else {
      for (let r = k & 1; r <= lim; r += 2) {
        ans = (ans + nCr(m, r)) % MOD;
      }
    }
    out.push(ans.toString());
  }
  console.log(out.join('\n'));
}

solve();
