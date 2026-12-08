const fs = require('fs');

function mulMod(a, b, mod) {
  const hi = a >> 15;
  const lo = a & 32767;
  return (((((hi * b) % mod) * 32768) % mod) + lo * b) % mod;
}

function solve() {
  const s = fs.readFileSync(0, 'utf-8').trim();
  if (!s) return;
  const n = parseInt(s, 10);
  const MOD = 998244353;
  const mx = 2 * n;
  const inv = new Int32Array(mx + 1);
  inv[1] = 1;
  for (let i = 2; i <= mx; i++) {
    inv[i] = MOD - mulMod(Math.floor(MOD / i), inv[MOD % i], MOD);
  }
  let sum = 0;
  for (let k = 1; k <= n; k++) {
    sum += inv[2 * k - 1];
    if (sum >= MOD) sum -= MOD;
  }
  console.log((sum * 2) % MOD);
}

solve();
