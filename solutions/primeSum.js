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
    let c1 = 0, c2 = 0, c3 = 0;
    for (let i = 0; i < n; i++) {
      const v = parseInt(tokens[ptr++], 10);
      if (v === 1) c1++;
      else if (v === 2) c2++;
      else c3++;
    }
    out.push((c1 * (c1 - 1)) / 2 + c1 * c2 + c2 * c3);
  }
  console.log(out.join('\n'));
}
solve();
