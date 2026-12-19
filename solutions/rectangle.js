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
    const m = parseInt(tokens[ptr++], 10);
    let r1 = n, r2 = -1, c1 = m, c2 = -1, ones = 0;
    for (let i = 0; i < n; i++) {
      const row = tokens[ptr++];
      for (let j = 0; j < m; j++) {
        if (row[j] === '1') {
          ones++;
          if (i < r1) r1 = i;
          if (i > r2) r2 = i;
          if (j < c1) c1 = j;
          if (j > c2) c2 = j;
        }
      }
    }
    if (ones === 0) out.push('NO');
    else out.push(ones === (r2 - r1 + 1) * (c2 - c1 + 1) ? 'YES' : 'NO');
  }
  console.log(out.join('\n'));
}
solve();

