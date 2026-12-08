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
    let mx = -1;
    let cnt = 0;
    for (let i = 0; i < n; i++) {
      const c = parseInt(toks[ptr++], 10);
      if (c > mx) {
        mx = c;
        cnt = 1;
      } else if (c === mx) {
        cnt++;
      }
    }
    let ans = modPow(2n, BigInt(n));
    if (cnt % 2 === 0) {
      const half = cnt >> 1;
      const comb = (((fact[cnt] * invFact[half]) % MOD) * invFact[half]) % MOD;
      const draw = (comb * modPow(2n, BigInt(n - cnt))) % MOD;
      ans = (ans - draw + MOD) % MOD;
    }
    out.push(ans.toString());
  }
  console.log(out.join('\n'));
}

solve();
