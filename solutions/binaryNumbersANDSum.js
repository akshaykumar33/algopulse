'use strict';

const fs = require('fs');

function solve() {
  const tokens = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
  if (tokens.length < 4 || tokens[0] === '') return;
  const n = parseInt(tokens[0], 10);
  const m = parseInt(tokens[1], 10);
  const a = tokens[2];
  const b = tokens[3];
  const MOD = 998244353;
  const pref = new Int32Array(m + 1);
  for (let i = 0; i < m; i++) {
    pref[i + 1] = pref[i] + (b[i] === '1' ? 1 : 0);
  }
  let ans = 0;
  let pow2 = 1;
  const lim = n < m ? n : m;
  for (let j = 0; j < lim; j++) {
    if (a[n - 1 - j] === '1') {
      const cnt = pref[m - j];
      ans = (ans + pow2 * cnt) % MOD;
    }
    pow2 = (pow2 * 2) % MOD;
  }
  console.log(ans);
}

solve();
