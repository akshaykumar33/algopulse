const fs = require('fs');

function modPow(b, e, mod) {
  let r = 1n;
  b %= mod;
  while (e > 0n) {
    if (e & 1n) r = (r * b) % mod;
    b = (b * b) % mod;
    e >>= 1n;
  }
  return r;
}

function solve() {
  const s = fs.readFileSync(0, 'utf-8').trim();
  if (!s) return;
  const k = BigInt(s);
  const MOD = 1000000007n;
  const nodes = (1n << k) - 2n;
  const ans = (6n * modPow(4n, nodes, MOD)) % MOD;
  console.log(ans.toString());
}

solve();
