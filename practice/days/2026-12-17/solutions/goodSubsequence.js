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
    let ans = 0, last = -1;
    for (let i = 0; i < n; i++) {
      const p = parseInt(tokens[ptr++], 10) % 2;
      if (p !== last) { ans++; last = p; }
    }
    out.push(ans);
  }
  console.log(out.join('\n'));
}
solve();
