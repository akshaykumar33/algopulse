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
    const x = parseInt(tokens[ptr++], 10);
    const diff = 2 * x - 2 * n;
    out.push(diff > 0 ? diff : 0);
  }
  console.log(out.join('\n'));
}
solve();
