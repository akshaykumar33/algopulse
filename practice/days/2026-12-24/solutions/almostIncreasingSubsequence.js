'use strict';

const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let idx = 0;

function solve() {
  const n = Number(data[idx++]);
  const q = Number(data[idx++]);
  const a = new Int32Array(n);
  for (let i = 0; i < n; i++) a[i] = Number(data[idx++]);
  const pref = new Int32Array(n + 1);
  for (let i = 1; i < n - 1; i++) {
    const bad = a[i - 1] >= a[i] && a[i] >= a[i + 1] ? 1 : 0;
    pref[i + 1] = pref[i] + bad;
  }
  pref[n] = pref[n - 1];
  const out = [];
  for (let i = 0; i < q; i++) {
    const l = Number(data[idx++]) - 1;
    const r = Number(data[idx++]) - 1;
    const len = r - l + 1;
    if (len <= 2) {
      out.push(len);
    } else {
      out.push(len - (pref[r] - pref[l + 1]));
    }
  }
  console.log(out.join('\n'));
}

solve();
