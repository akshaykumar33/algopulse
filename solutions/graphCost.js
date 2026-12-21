'use strict';

const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;

const nextInt = () => Number(data[ptr++]);

function solve() {
  const t = nextInt();
  const out = [];
  for (let tc = 0; tc < t; tc++) {
    const n = nextInt();
    const a = new Int32Array(n);
    let mIdx = 0;
    for (let i = 0; i < n; i++) {
      const v = nextInt();
      a[i] = v;
      if (v < a[mIdx]) mIdx = i;
    }
    let ans = 0;
    let cur = 0;
    for (let i = 1; i <= mIdx; i++) {
      if (a[i] < a[cur]) {
        ans += (i - cur) * a[cur];
        cur = i;
      }
    }
    if (cur < mIdx) ans += (mIdx - cur) * a[cur];
    cur = n - 1;
    for (let i = n - 2; i >= mIdx; i--) {
      if (a[i] < a[cur]) {
        ans += (cur - i) * a[cur];
        cur = i;
      }
    }
    if (cur > mIdx) ans += (cur - mIdx) * a[cur];
    out.push(ans);
  }
  process.stdout.write(out.join('\n') + '\n');
}

solve();
