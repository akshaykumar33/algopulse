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
    const s = tokens[ptr++];
    let bal = 0, ans = 0;
    for (let i = 0; i < n; i++) {
      bal += s[i] === '1' ? 1 : -1;
      if (bal > 0) ans++;
    }
    out.push(ans);
  }
  console.log(out.join('\n'));
}
solve();
