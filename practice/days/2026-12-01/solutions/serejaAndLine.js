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
    const line = [];
    let ans = 0;
    for (let i = 1; i <= n; i++) {
      const p = +s[ptr++];
      let idx = 0;
      if (p !== 0) {
        idx = line.indexOf(p) + 1;
      }
      const r = line.length - idx;
      ans += idx < r ? idx : r;
      line.splice(idx, 0, i);
    }
    out.push(ans);
  }
  process.stdout.write(out.join('\n') + '\n');
}

solve();
