'use strict';
const fs = require('fs');

function solve() {
  const s = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
  if (!s[0]) return;
  let ptr = 0;
  const t = +s[ptr++];
  const MOD = 998244353;
  function mul(a, b) {
    b %= MOD;
    const ah = a >>> 15;
    const al = a & 32767;
    return (((ah * b) % MOD) * 32768 + al * b) % MOD;
  }
  const out = [];
  for (let tc = 0; tc < t; tc++) {
    const n = +s[ptr++];
    let ones = 0;
    let ans = 1;
    const evens = [];
    for (let i = 0; i < n; i++) {
      const v = +s[ptr++];
      if (v === 1) {
        ones++;
      } else if ((v & 1) === 0) {
        evens.push(v);
      } else {
        ans = mul(ans, v);
      }
    }
    evens.sort((a, b) => a - b);
    for (let i = 0; i < evens.length; i++) {
      const v = i < ones ? evens[i] + 1 : evens[i];
      ans = mul(ans, v);
    }
    out.push(ans);
  }
  process.stdout.write(out.join('\n') + '\n');
}

solve();
