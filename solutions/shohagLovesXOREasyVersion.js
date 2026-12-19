'use strict';
const fs = require('fs');
function solve() {
  const tokens = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
  let ptr = 0;
  if (ptr >= tokens.length || tokens[0] === '') return;
  const t = parseInt(tokens[ptr++], 10);
  const out = [];
  for (let tc = 0; tc < t; tc++) {
    const x = Number(tokens[ptr++]);
    const m = Number(tokens[ptr++]);
    const lim = Math.min(m, 2 * x);
    let ans = 0;
    for (let y = 1; y <= lim; y++) {
      if (y === x) continue;
      const d = x ^ y;
      if (x % d === 0 || y % d === 0) ans++;
    }
    out.push(ans);
  }
  console.log(out.join('\n'));
}
solve();

