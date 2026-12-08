'use strict';
const fs = require('fs');

function solve() {
  const s = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
  let ptr = 0;
  const n = +s[ptr++];
  const a = new Int32Array(n);
  const b = new Int32Array(n);
  for (let i = 0; i < n; i++) a[i] = +s[ptr++];
  for (let i = 0; i < n; i++) b[i] = +s[ptr++];

  const BASE = 1000000000;
  let baseHi = 0;
  let baseLo = 0;
  for (let i = 0; i < n; i++) {
    baseLo += a[i] * b[i];
    if (baseLo >= BASE) {
      const q = Math.floor(baseLo / BASE);
      baseHi += q;
      baseLo -= q * BASE;
    }
  }

  let bestHi = 0;
  let bestLo = 0;

  for (let c = 0; c < n; c++) {
    let hi = 0;
    let lo = 0;
    let l = c - 1;
    let r = c + 1;
    while (l >= 0 && r < n) {
      lo += (a[l] - a[r]) * (b[r] - b[l]);
      if (lo >= BASE || lo < 0) {
        const q = Math.floor(lo / BASE);
        hi += q;
        lo -= q * BASE;
      }
      if (hi > bestHi || (hi === bestHi && lo > bestLo)) {
        bestHi = hi;
        bestLo = lo;
      }
      l--;
      r++;
    }

    hi = 0;
    lo = 0;
    l = c;
    r = c + 1;
    while (l >= 0 && r < n) {
      lo += (a[l] - a[r]) * (b[r] - b[l]);
      if (lo >= BASE || lo < 0) {
        const q = Math.floor(lo / BASE);
        hi += q;
        lo -= q * BASE;
      }
      if (hi > bestHi || (hi === bestHi && lo > bestLo)) {
        bestHi = hi;
        bestLo = lo;
      }
      l--;
      r++;
    }
  }

  const ans = BigInt(baseHi + bestHi) * 1000000000n + BigInt(baseLo + bestLo);
  console.log(ans.toString());
}

solve();
