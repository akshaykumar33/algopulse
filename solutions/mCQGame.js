'use strict';
const fs = require('fs');
function solve() {
  const tokens = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
  let ptr = 0;
  if (ptr >= tokens.length || tokens[0] === '') return;
  const T = parseInt(tokens[ptr++], 10);
  const MOD = 1000000007n;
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
  const out = [];
  for (let tc = 0; tc < T; tc++) {
    const n = BigInt(tokens[ptr++]);
    const k = BigInt(tokens[ptr++]);
    const kMod = ((k % MOD) + MOD) % MOD;
    if (n === 0n || kMod === 0n) {
      out.push('0');
    } else if (kMod === 1n) {
      out.push((n % MOD).toString());
    } else {
      const num = (kMod * ((modPow(kMod, n) - 1n + MOD) % MOD)) % MOD;
      const den = modPow((kMod - 1n + MOD) % MOD, MOD - 2n);
      out.push(((num * den) % MOD).toString());
    }
  }
  console.log(out.join('\n'));
}
solve();

