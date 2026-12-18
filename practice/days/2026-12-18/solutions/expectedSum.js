'use strict';
const fs = require('fs');
function solve() {
  const tokens = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
  let ptr = 0;
  if (ptr >= tokens.length || tokens[0] === '') return;
  const T = parseInt(tokens[ptr++], 10);
  const MOD = 998244353n;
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
    const A = BigInt(tokens[ptr++]);
    const B = BigInt(tokens[ptr++]);
    const N = A + B;
    const turns = (N + 1n) >> 1n;
    const ans = (((A * turns) % MOD) * modPow(N, MOD - 2n)) % MOD;
    out.push(ans.toString());
  }
  console.log(out.join('\n'));
}
solve();

