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
    const k = parseInt(tokens[ptr++], 10);
    if (k % 3 !== 0) {
      out.push(n % 3 === 0 ? 'Bob' : 'Alice');
    } else {
      const r = n % (k + 1);
      out.push(r === k || r % 3 !== 0 ? 'Alice' : 'Bob');
    }
  }
  console.log(out.join('\n'));
}
solve();
