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
    const freq = new Int32Array(n + 1);
    let mx = 0;
    for (let i = 0; i < n; i++) {
      const v = Number(tokens[ptr++]);
      const c = ++freq[v];
      if (c > mx) mx = c;
    }
    out.push(n - mx);
  }
  process.stdout.write(out.join('\n') + '\n');
}

solve();
