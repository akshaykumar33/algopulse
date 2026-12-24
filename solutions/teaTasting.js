'use strict';

const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let idx = 0;

function solve() {
  const t = Number(data[idx++]);
  const out = [];
  for (let tc = 0; tc < t; tc++) {
    const n = Number(data[idx++]);
    const a = new Float64Array(n);
    const b = new Float64Array(n);
    for (let i = 0; i < n; i++) a[i] = Number(data[idx++]);
    const pref = new Float64Array(n + 1);
    for (let i = 0; i < n; i++) {
      b[i] = Number(data[idx++]);
      pref[i + 1] = pref[i] + b[i];
    }
    const diff = new Int32Array(n + 1);
    const extra = new Float64Array(n + 1);
    for (let i = 0; i < n; i++) {
      const target = pref[i] + a[i];
      let lo = i;
      let hi = n;
      while (lo < hi) {
        const mid = (lo + hi + 1) >> 1;
        if (pref[mid] <= target) lo = mid;
        else hi = mid - 1;
      }
      diff[i]++;
      diff[lo]--;
      if (lo < n) {
        extra[lo] += target - pref[lo];
      }
    }
    const res = new Array(n);
    let cur = 0;
    for (let i = 0; i < n; i++) {
      cur += diff[i];
      res[i] = cur * b[i] + extra[i];
    }
    out.push(res.join(' '));
  }
  console.log(out.join('\n'));
}

solve();
