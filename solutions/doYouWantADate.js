'use strict';
const fs = require('fs');

function solve() {
  const buf = fs.readFileSync(0);
  const len = buf.length;
  let ptr = 0;
  function nextInt() {
    while (ptr < len && buf[ptr] <= 32) ptr++;
    let v = 0;
    while (ptr < len && buf[ptr] > 32) {
      v = v * 10 + (buf[ptr] - 48);
      ptr++;
    }
    return v;
  }

  const n = nextInt();
  const x = new Int32Array(n);
  for (let i = 0; i < n; i++) x[i] = nextInt();
  x.sort();

  const MOD = 1000000007;
  const p2 = new Int32Array(n);
  p2[0] = 1;
  for (let i = 1; i < n; i++) {
    let v = p2[i - 1] * 2;
    if (v >= MOD) v -= MOD;
    p2[i] = v;
  }

  let ans = 0;
  for (let i = 0; i < n; i++) {
    let diff = p2[i] - p2[n - 1 - i];
    if (diff < 0) diff += MOD;
    const a = x[i] % MOD;
    const ah = a >>> 15;
    const al = a & 32767;
    const term = (((ah * diff) % MOD) * 32768 + al * diff) % MOD;
    ans += term;
    if (ans >= MOD) ans -= MOD;
  }
  console.log(ans);
}

solve();
