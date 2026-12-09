'use strict';

const fs = require('fs');

function solve() {
  const tokens = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
  if (!tokens[0]) return;
  let ptr = 0;
  const t = Number(tokens[ptr++]);
  const out = [];
  const cnt = new Int32Array(26);
  for (let tc = 0; tc < t; tc++) {
    const n = Number(tokens[ptr++]);
    const s = tokens[ptr++];
    if (n % 2 !== 0) {
      out.push('NO');
      continue;
    }
    cnt.fill(0);
    for (let i = 0; i < n; i++) cnt[s.charCodeAt(i) - 97]++;
    let ok = true;
    for (let c = 0; c < 26; c++) {
      if (cnt[c] & 1) {
        ok = false;
        break;
      }
    }
    out.push(ok ? 'YES' : 'NO');
  }
  process.stdout.write(out.join('\n') + '\n');
}

solve();
