'use strict';
const fs = require('fs');
function solve() {
  const tokens = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
  let ptr = 0;
  if (ptr >= tokens.length || tokens[0] === '') return;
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
  const T = parseInt(tokens[ptr++], 10);
  const out = [];
  for (let tc = 0; tc < T; tc++) {
    const n = BigInt(tokens[ptr++]);
    const m = BigInt(tokens[ptr++]);
    const en = n & 1n;
    const em = m & 1n;
    let exp = 0n;
    if (en === 0n && em === 0n) exp = (n * m) % (MOD - 1n);
    else if (en === 1n && em === 1n) exp = (((n - 1n) % (MOD - 1n)) * ((m - 1n) % (MOD - 1n)) + 1n) % (MOD - 1n);
    else exp = (((n * m) - 2n) % (MOD - 1n) + (MOD - 1n)) % (MOD - 1n);
    out.push(modPow(2n, exp).toString());
  }
  console.log(out.join('\n'));
}
solve();

