'use strict';
const fs = require('fs');

function solve() {
  const buf = fs.readFileSync(0);
  const len = buf.length;
  let pos = 0;
  function nextInt() {
    while (pos < len && buf[pos] <= 32) pos++;
    let sign = 1;
    if (pos < len && buf[pos] === 45) {
      sign = -1;
      pos++;
    }
    let res = 0;
    while (pos < len && buf[pos] > 32) {
      res = res * 10 + (buf[pos++] - 48);
    }
    return res * sign;
  }
  const t = nextInt();
  const out = new Array(t);
  for (let tc = 0; tc < t; tc++) {
    const n = nextInt();
    const c = new Int32Array(n);
    const a = new Int32Array(n);
    const b = new Int32Array(n);
    for (let i = 0; i < n; i++) c[i] = nextInt();
    for (let i = 0; i < n; i++) a[i] = nextInt();
    for (let i = 0; i < n; i++) b[i] = nextInt();
    let ans = 0;
    let dp = 0;
    for (let i = 1; i < n; i++) {
      const diff = a[i] > b[i] ? a[i] - b[i] : b[i] - a[i];
      if (diff === 0) {
        dp = c[i] + 1;
      } else {
        const opt1 = c[i] + 1 + diff;
        const opt2 = i > 1 ? c[i] + 1 + dp - diff : 0;
        dp = opt1 > opt2 ? opt1 : opt2;
      }
      if (dp > ans) ans = dp;
    }
    out[tc] = ans;
  }
  process.stdout.write(out.join('\n') + '\n');
}

solve();
