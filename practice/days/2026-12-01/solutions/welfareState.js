'use strict';
const fs = require('fs');

function solve() {
  const buf = fs.readFileSync(0);
  const len = buf.length;
  let pos = 0;
  function nextInt() {
    while (pos < len && buf[pos] <= 32) pos++;
    let res = 0;
    while (pos < len && buf[pos] > 32) {
      res = res * 10 + (buf[pos++] - 48);
    }
    return res;
  }
  const n = nextInt();
  const val = new Int32Array(n + 1);
  const time = new Int32Array(n + 1);
  for (let i = 1; i <= n; i++) val[i] = nextInt();
  const q = nextInt();
  const suf = new Int32Array(q + 1);
  for (let t = 1; t <= q; t++) {
    const op = nextInt();
    if (op === 1) {
      const p = nextInt();
      const x = nextInt();
      val[p] = x;
      time[p] = t;
    } else {
      suf[t] = nextInt();
    }
  }
  for (let t = q - 1; t >= 0; t--) {
    if (suf[t + 1] > suf[t]) suf[t] = suf[t + 1];
  }
  const out = new Array(n);
  for (let i = 1; i <= n; i++) {
    const v = val[i];
    const s = suf[time[i]];
    out[i - 1] = v > s ? v : s;
  }
  process.stdout.write(out.join(' ') + '\n');
}

solve();
