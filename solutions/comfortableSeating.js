'use strict';

const fs = require('fs');

function solve() {
  const tokens = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
  let ptr = 0;
  if (ptr >= tokens.length || tokens[0] === '') return;
  const T = parseInt(tokens[ptr++], 10);
  const out = [];
  for (let tc = 0; tc < T; tc++) {
    const n = parseInt(tokens[ptr++], 10);
    let mn = 1e9, cnt = 0;
    for (let i = 0; i < n; i++) {
      const x = parseInt(tokens[ptr++], 10);
      if (x < mn) { mn = x; cnt = 1; }
      else if (x === mn) cnt++;
    }
    out.push(cnt >= 2 ? 'YES' : 'NO');
  }
  console.log(out.join('\n'));
}

solve();
