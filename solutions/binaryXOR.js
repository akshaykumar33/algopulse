const fs = require('fs');
const toks = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;
const MOD = 1000000007n;
const MAX = 100005;
const fact = new Array(MAX);
const invFact = new Array(MAX);

function modPow(a, e) {
  let r = 1n;
  let b = a % MOD;
  let p = e;
  while (p > 0n) {
    if (p & 1n) r = (r * b) % MOD;
    b = (b * b) % MOD;
    p >>= 1n;
  }
  return r;
}

fact[0] = 1n;
for (let i = 1; i < MAX; i++) fact[i] = (fact[i - 1] * BigInt(i)) % MOD;
invFact[MAX - 1] = modPow(fact[MAX - 1], MOD - 2n);
for (let i = MAX - 2; i >= 0; i--) invFact[i] = (invFact[i + 1] * BigInt(i + 1)) % MOD;

function solve() {
  if (!toks[0]) return;
  const T = parseInt(toks[ptr++], 10);
  const out = [];
  for (let tc = 0; tc < T; tc++) {
    const n = parseInt(toks[ptr++], 10);
    const a = toks[ptr++];
    const b = toks[ptr++];
    let ca = 0, cb = 0;
    for (let i = 0; i < n; i++) {
      if (a[i] === '1') ca++;
      if (b[i] === '1') cb++;
    }
    const lo = Math.abs(ca - cb);
    const hi = Math.min(ca + cb, 2 * n - ca - cb);
    let ans = 0n;
    for (let k = lo; k <= hi; k += 2) {
      ans = (ans + (((fact[n] * invFact[k]) % MOD) * invFact[n - k]) % MOD) % MOD;
    }
    out.push(ans.toString());
  }
  console.log(out.join('\n'));
}

solve();
