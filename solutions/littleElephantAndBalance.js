'use strict';
const fs = require('fs');
function solve() {
  const tokens = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
  let ptr = 0;
  if (ptr >= tokens.length || tokens[0] === '') return;
  const T = parseInt(tokens[ptr++], 10);
  const out = [];
  for (let tc = 0; tc < T; tc++) {
    const s = tokens[ptr++];
    const n = s.length;
    let ans = (n * (n + 1)) / 2;
    let run = 0;
    for (let i = 0; i < n; i++) {
      if (s[i] === '7') run++;
      else {
        ans -= (run * (run + 1)) / 2;
        run = 0;
      }
    }
    ans -= (run * (run + 1)) / 2;
    out.push(ans);
  }
  console.log(out.join('\n'));
}
solve();

