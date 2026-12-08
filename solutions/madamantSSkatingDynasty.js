const fs = require('fs');
const MOD = 998244353;
const MAXN = 200005;
const inv = new Int32Array(MAXN + 1);
inv[1] = 1;
function mul(a, b) {
  return Number((BigInt(a) * BigInt(b)) % 998244353n);
}
for (let i = 2; i <= MAXN; i++) {
  inv[i] = (MOD - mul(Math.floor(MOD / i), inv[MOD % i])) % MOD;
}
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
const t = +data[ptr++];
const out = [];
for (let tc = 0; tc < t; tc++) {
  const n = +data[ptr++];
  const a = new Int32Array(n);
  for (let i = 0; i < n; i++) a[i] = +data[ptr++];
  a.sort();
  let fact = 1;
  for (let i = 2; i < n; i++) fact = mul(fact, i);
  let suff = a[n - 1] % MOD;
  let sum = 0;
  for (let i = n - 2; i >= 0; i--) {
    const cnt = n - 1 - i;
    const diff = ((suff - mul(cnt, a[i] % MOD)) % MOD + MOD) % MOD;
    sum = (sum + mul(diff, inv[cnt])) % MOD;
    suff = (suff + a[i]) % MOD;
  }
  out.push(mul(fact, sum));
}
console.log(out.join('\n'));
