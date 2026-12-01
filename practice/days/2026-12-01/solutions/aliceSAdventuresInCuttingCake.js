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
  const t = nextInt();
  const out = new Array(t);
  for (let tc = 0; tc < t; tc++) {
    const n = nextInt();
    const m = nextInt();
    const v = nextInt();
    const a = new Int32Array(n);
    const psum = new Float64Array(n + 1);
    for (let i = 0; i < n; i++) {
      const val = nextInt();
      a[i] = val;
      psum[i + 1] = psum[i] + val;
    }
    const firstL = new Int32Array(m + 1);
    firstL[0] = 0;
    let cnt = 0;
    let cur = 0;
    for (let i = 0; i < n && cnt < m; i++) {
      cur += a[i];
      if (cur >= v) {
        cnt++;
        firstL[cnt] = i + 1;
        cur = 0;
      }
    }
    if (cnt < m) {
      out[tc] = -1;
      continue;
    }
    const lastR = new Int32Array(m + 1);
    lastR[0] = n;
    cnt = 0;
    cur = 0;
    for (let i = n - 1; i >= 0 && cnt < m; i--) {
      cur += a[i];
      if (cur >= v) {
        cnt++;
        lastR[cnt] = i;
        cur = 0;
      }
    }
    let ans = 0;
    for (let p = 0; p <= m; p++) {
      const l = firstL[p];
      const r = lastR[m - p];
      if (l <= r) {
        const s = psum[r] - psum[l];
        if (s > ans) ans = s;
      }
    }
    out[tc] = ans;
  }
  process.stdout.write(out.join('\n') + '\n');
}

solve();
