'use strict';
const fs = require('fs');
function solve() {
  const tokens = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
  let ptr = 0;
  if (ptr >= tokens.length || tokens[0] === '') return;
  const T = parseInt(tokens[ptr++], 10);
  const out = [];
  for (let tc = 0; tc < T; tc++) {
    const x = BigInt(tokens[ptr++]);
    let p = 1n;
    while (p <= x) p <<= 1n;
    const a = x * (p + 1n);
    const b = x * p;
    out.push(a.toString() + ' ' + b.toString());
  }
  console.log(out.join('\n'));
}
solve();

