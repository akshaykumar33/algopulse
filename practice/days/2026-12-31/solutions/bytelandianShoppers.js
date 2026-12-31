const fs = require('fs');

const input = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let idx = 0;
const nextInt = () => parseInt(input[idx++], 10);

const MOD = 1000000007;
const MAX = 40000;

function mul(a, b) {
  const ah = a >>> 15;
  const al = a & 32767;
  return ((((ah * b) % MOD) * 32768) + al * b) % MOD;
}

function powMod(base, exp) {
  let res = 1;
  base %= MOD;
  while (exp > 0) {
    if (exp & 1) res = mul(res, base);
    base = mul(base, base);
    exp >>= 1;
  }
  return res;
}

const fact = new Int32Array(MAX + 1);
const invFact = new Int32Array(MAX + 1);
fact[0] = 1;
for (let i = 1; i <= MAX; i++) fact[i] = mul(fact[i - 1], i);
invFact[MAX] = powMod(fact[MAX], MOD - 2);
for (let i = MAX; i >= 1; i--) invFact[i - 1] = mul(invFact[i], i);

function nCr(n, r) {
  if (r < 0 || r > n) return 0;
  return mul(fact[n], mul(invFact[r], invFact[n - r]));
}

const T = nextInt();
const out = [];
for (let t = 0; t < T; t++) {
  const n = nextInt();
  const m = nextInt();
  const r = nextInt();
  let ans = 0;
  for (let i = 0; i < n; i++) {
    const ci = nCr(n, i);
    for (let j = 0; j < m; j++) {
      const cells = (n - i) * (m - j);
      if (cells < r) break;
      const ways = mul(mul(ci, nCr(m, j)), nCr(cells, r));
      if ((i + j) & 1) ans -= ways;
      else ans += ways;
      if (ans >= MOD) ans -= MOD;
      else if (ans < 0) ans += MOD;
    }
  }
  out.push(ans);
}

console.log(out.join('\n'));
