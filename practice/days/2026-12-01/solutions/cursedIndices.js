'use strict';
const fs = require('fs');

function solve() {
  const s = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
  if (!s[0]) return;
  let ptr = 0;
  const t = +s[ptr++];
  const out = [];
  for (let tc = 0; tc < t; tc++) {
    const n = +s[ptr++];
    const a = new Int32Array(n);
    for (let i = 0; i < n; i++) a[i] = +s[ptr++];
    a.sort();
    const good = [];
    const bad = [];
    let pref = 0;
    for (let i = 0; i < n; i++) {
      if (a[i] > pref) {
        good.push(a[i]);
        pref += a[i];
      } else {
        bad.push(a[i]);
      }
    }
    out.push(bad.length + '\n' + good.concat(bad).join(' '));
  }
  process.stdout.write(out.join('\n') + '\n');
}

solve();
