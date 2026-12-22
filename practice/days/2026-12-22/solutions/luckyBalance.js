const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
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
  if (data.length === 0 || data[0] === '') return;
  const MAXN = 5005;
  const fact = new Array(MAXN);
  const invFact = new Array(MAXN);
  fact[0] = 1n;
  for (let i = 1; i < MAXN; i++) fact[i] = (fact[i - 1] * BigInt(i)) % MOD;
  invFact[MAXN - 1] = modPow(fact[MAXN - 1], MOD - 2n);
  for (let i = MAXN - 2; i >= 0; i--) invFact[i] = (invFact[i + 1] * BigInt(i + 1)) % MOD;

  function nCr(n, r) {
    if (r < 0 || r > n) return 0n;
    return (((fact[n] * invFact[r]) % MOD) * invFact[n - r]) % MOD;
  }

  const T = parseInt(data[ptr++], 10);
  const out = [];
  for (let tc = 0; tc < T; tc++) {
    const s = data[ptr++];
    const n = s.length;
    let c4 = 0;
    for (let i = 0; i < n; i++) {
      if (s.charCodeAt(i) === 52) c4++;
    }
    const c7 = n - c4;
    if (c4 === 0 || c7 === 0) {
      out.push('1');
      continue;
    }
    let ans = nCr(n, c4) - nCr(n - 2, c4 - 1);
    if (ans < 0n) ans += MOD;
    out.push(ans.toString());
  }
  console.log(out.join('\n'));
}

solve();
