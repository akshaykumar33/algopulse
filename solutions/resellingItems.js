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
    const a = new Int32Array(n);
    for (let i = 0; i < n; i++) a[i] = parseInt(tokens[ptr++], 10);
    a.sort((x, y) => y - x);
    let ans = 0;
    for (let i = 0; i < n; i++) {
      const cost = i < k ? 5 : 10;
      if (a[i] > cost) ans += a[i] - cost;
    }
    out.push(ans);
  }
  console.log(out.join('\n'));
}
solve();
