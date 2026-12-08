'use strict';

const fs = require('fs');

function solve() {
  const tokens = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
  if (!tokens[0]) return;
  const delta = { p: 100, m: 50, c: 200, a: -50, i: -100, e: -150, 0: 0 };
  let ptr = 0;
  const t = Number(tokens[ptr++]);
  const out = [];
  for (let tc = 0; tc < t; tc++) {
    const s = tokens[ptr++];
    let cur = 0;
    let mn = 0;
    for (let j = 0; j < s.length; j++) {
      cur += (delta[s[j]] || 0) - 10;
      if (cur < mn) mn = cur;
    }
    out.push(-mn);
  }
  process.stdout.write(out.join('\n') + '\n');
}

solve();
