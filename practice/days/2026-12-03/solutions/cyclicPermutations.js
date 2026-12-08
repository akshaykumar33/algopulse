const fs = require('fs');

function solve() {
  const raw = fs.readFileSync(0, 'utf-8').trim();
  if (!raw) return;
  const n = parseInt(raw, 10);
  const MOD = 1000000007n;
  let fact = 1n;
  let pow2 = 1n;
  for (let i = 1; i <= n; i++) {
    fact = (fact * BigInt(i)) % MOD;
    if (i < n) pow2 = (pow2 * 2n) % MOD;
  }
  const ans = (fact - pow2 + MOD) % MOD;
  console.log(ans.toString());
}

solve();
