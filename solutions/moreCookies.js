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
    const c = parseInt(tokens[ptr++], 10);
    const s = new Set();
    let mn = 1e9;
    for (let i = 0; i < n; i++) {
      const x = parseInt(tokens[ptr++], 10);
      s.add(x);
      if (x < mn) mn = x;
    }
    let cur = c;
    while (cur <= mn || s.has(cur)) cur++;
    out.push(cur - c);
  }
  console.log(out.join('\n'));
}
solve();
