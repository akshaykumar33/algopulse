const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

const MOD = 998244353;
const MAXN = 200000;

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

const fact = new Int32Array(MAXN + 1);
const invFact = new Int32Array(MAXN + 1);
fact[0] = 1;
for (let i = 1; i <= MAXN; i++) fact[i] = mul(fact[i - 1], i);
invFact[MAXN] = modPow(fact[MAXN], MOD - 2);
for (let i = MAXN; i >= 1; i--) invFact[i - 1] = mul(invFact[i], i);

function nCr(n, r) {
  if (r < 0 || r > n) return 0;
  return mul(fact[n], mul(invFact[r], invFact[n - r]));
}

const output = [];

function solve() {
  if (input.length === 0 || input[0] === '') return;
  const T = parseInt(input[ptr++], 10);
  for (let t = 0; t < T; t++) {
    const n = parseInt(input[ptr++], 10);
    const a = input[ptr++];
    let k = 1;
    for (let i = 1; i < n; i++) {
      if (a.charCodeAt(i) !== a.charCodeAt(i - 1)) k++;
    }
    let ans = nCr(n - 1, k - 1);
    for (let r = 1; r < k; r++) {
      ans += 2 * nCr(n - 1, r - 1);
      if (ans >= 2 * MOD) ans -= 2 * MOD;
      if (ans >= MOD) ans -= MOD;
    }
    output.push(ans);
  }
}

solve();
console.log(output.join('\n'));
