const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
const nextInt = () => parseInt(data[ptr++], 10);

const MOD = 998244353;

function mulMod(a, b) {
  const ah = a >>> 15;
  const al = a & 32767;
  const bh = b >>> 15;
  const bl = b & 32767;
  const hi = (ah * bh) % MOD;
  const mid = (ah * bl + al * bh) % MOD;
  const lo = al * bl;
  return (((hi * 1073741824) % MOD) + ((mid * 32768) % MOD) + lo) % MOD;
}

function powMod(a, e) {
  let res = 1;
  let base = a % MOD;
  while (e > 0) {
    if (e & 1) res = mulMod(res, base);
    base = mulMod(base, base);
    e >>>= 1;
  }
  return res;
}

function solve() {
  if (!data[0]) return;
  const n = nextInt();
  const m = nextInt();
  const byR = Array.from({ length: m + 1 }, () => []);
  let base = 1;
  for (let i = 0; i < n; i++) {
    const l = nextInt();
    const r = nextInt();
    const p = nextInt();
    const q = nextInt();
    const qp = q - p;
    base = mulMod(base, mulMod(qp, powMod(q, MOD - 2)));
    const w = mulMod(p, powMod(qp, MOD - 2));
    byR[r].push(l, w);
  }
  const dp = new Int32Array(m + 1);
  dp[0] = 1;
  for (let r = 1; r <= m; r++) {
    const list = byR[r];
    let sum = 0;
    for (let i = 0; i < list.length; i += 2) {
      const l = list[i];
      const w = list[i + 1];
      sum += mulMod(dp[l - 1], w);
      if (sum >= MOD) sum -= MOD;
    }
    dp[r] = sum;
  }
  console.log(String(mulMod(base, dp[m])));
}

solve();
