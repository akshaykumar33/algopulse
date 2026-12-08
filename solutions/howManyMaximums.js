'use strict';

const fs = require('fs');

function solve() {
  const tokens = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
  if (!tokens[0]) return;
  let ptr = 0;
  const t = Number(tokens[ptr++]);
  const out = [];
  for (let tc = 0; tc < t; tc++) {
    const n = Number(tokens[ptr++]);
    const s = tokens[ptr++];
    let ans = 0;
    for (let i = 0; i < n; i++) {
      const leftOk = i === 0 || s[i - 1] === '0';
      const rightOk = i === n - 1 || s[i] === '1';
      if (leftOk && rightOk) ans++;
    }
    out.push(ans);
  }
  process.stdout.write(out.join('\n') + '\n');
}

solve();
