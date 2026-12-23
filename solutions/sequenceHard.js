const fs = require('fs');
const data = fs.readFileSync(0, 'utf8');
let idx = 0;
const len = data.length;

function nextInt() {
  while (idx < len && data.charCodeAt(idx) <= 32) idx++;
  let num = 0;
  while (idx < len) {
    const c = data.charCodeAt(idx);
    if (c <= 32) break;
    num = num * 10 + (c - 48);
    idx++;
  }
  return num;
}

const MOD = 998244353n;
const MAXN = 200005;
const fact = new BigInt64Array(MAXN);
const invFact = new BigInt64Array(MAXN);

function modPow(a, b) {
  let res = 1n;
  a %= MOD;
  while (b > 0n) {
    if (b & 1n) res = (res * a) % MOD;
    a = (a * a) % MOD;
    b >>= 1n;
  }
  return res;
}

fact[0] = 1n;
for (let i = 1; i < MAXN; i++) {
  fact[i] = (fact[i - 1] * BigInt(i)) % MOD;
}
invFact[MAXN - 1] = modPow(fact[MAXN - 1], MOD - 2n);
for (let i = MAXN - 2; i >= 0; i--) {
  invFact[i] = (invFact[i + 1] * BigInt(i + 1)) % MOD;
}

function nCr(n, r) {
  if (r < 0 || r > n) return 0n;
  return (((fact[n] * invFact[r]) % MOD) * invFact[n - r]) % MOD;
}

function solve() {
  const T = nextInt();
  const out = [];
  for (let t = 0; t < T; t++) {
    const n = nextInt();
    const k = nextInt();
    let ans = fact[n + 1];
    const maxJ = Math.floor((n + 1) / (k + 1));
    for (let j = 1; j <= maxJ; j++) {
      const jk = j * k;
      const term = (((fact[n - jk] * fact[jk]) % MOD) * nCr(n + 2, jk + j + 1)) % MOD;
      if (j & 1) {
        ans -= term;
        if (ans < 0n) ans += MOD;
      } else {
        ans += term;
        if (ans >= MOD) ans -= MOD;
      }
    }
    out.push(ans.toString());
  }
  console.log(out.join('\n'));
}

solve();
