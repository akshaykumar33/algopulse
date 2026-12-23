'use strict';

const fs = require('fs');

const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;

const MOD = 1000000007;

function mulMod(a, b) {
  const hi = b >>> 15;
  const lo = b & 32767;
  return ((((a * hi) % MOD) * 32768) + a * lo) % MOD;
}

function solve() {
  const t = parseInt(data[ptr++], 10);
  const out = [];
  for (let tc = 0; tc < t; tc++) {
    const s = data[ptr++];
    const n = s.length;
    let val = 0;
    let powL = 1;
    let powL1 = 1;
    for (let i = 0; i < n; i++) {
      const d = s.charCodeAt(i) - 48;
      val = (val * 10 + d) % MOD;
      powL1 = powL;
      powL = (powL * 10) % MOD;
    }
    let ans = 0;
    for (let i = 0; i < n; i++) {
      ans = mulMod(ans, powL) + val;
      if (ans >= MOD) ans -= MOD;
      const d = s.charCodeAt(i) - 48;
      val = val - ((d * powL1) % MOD);
      if (val < 0) val += MOD;
      val = (val * 10 + d) % MOD;
    }
    out.push(ans);
  }
  process.stdout.write(out.join('\n') + '\n');
}

solve();
