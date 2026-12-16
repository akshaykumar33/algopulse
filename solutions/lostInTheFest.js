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
    const h = new Int32Array(n);
    for (let i = 0; i < n; i++) h[i] = parseInt(tokens[ptr++], 10);
    const target = h[n - 1];
    let first = -1;
    for (let i = 0; i < n - 1; i++) {
      if (h[i] >= target) {
        first = i;
        break;
      }
    }
    out.push(first === -1 ? 0 : (n - 1) - first);
  }
  console.log(out.join('\n'));
}

solve();
