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
    const x = +s[ptr++];
    let prev = +s[ptr++];
    let dp0 = 0;
    let dp1 = 0;
    for (let i = 1; i < n; i++) {
      const cur = +s[ptr++];
      const a0 = prev;
      const a1 = prev + x;
      const b0 = cur;
      const b1 = cur + x;
      const ndp0 = Math.max(dp0 + (a0 ^ b0), dp1 + (a1 ^ b0));
      const ndp1 = Math.max(dp0 + (a0 ^ b1), dp1 + (a1 ^ b1));
      dp0 = ndp0;
      dp1 = ndp1;
      prev = cur;
    }
    out.push(dp0 > dp1 ? dp0 : dp1);
  }
  process.stdout.write(out.join('\n') + '\n');
}

solve();
