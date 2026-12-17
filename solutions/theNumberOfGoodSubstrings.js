'use strict';
const fs = require('fs');
function solve() {
  const tokens = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
  let ptr = 0;
  if (ptr >= tokens.length || tokens[0] === '') return;
  const t = parseInt(tokens[ptr++], 10);
  const out = [];
  for (let tc = 0; tc < t; tc++) {
    const s = tokens[ptr++];
    const n = s.length;
    let zeros = 0;
    let ans = 0;
    for (let i = 0; i < n; i++) {
      if (s[i] === '0') {
        zeros++;
        continue;
      }
      let val = 0;
      for (let j = i; j < n && j < i + 20; j++) {
        val = (val << 1) | (s.charCodeAt(j) - 48);
        const len = j - i + 1;
        if (val >= len && val - len <= zeros) ans++;
      }
      zeros = 0;
    }
    out.push(ans);
  }
  console.log(out.join('\n'));
}
solve();
