'use strict';
const fs = require('fs');
function solve() {
  const tokens = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
  let ptr = 0;
  if (ptr >= tokens.length || tokens[0] === '') return;
  const t = parseInt(tokens[ptr++], 10);
  const out = [];
  for (let tc = 0; tc < t; tc++) {
    const n = parseInt(tokens[ptr++], 10);
    const s = tokens[ptr++];
    let ok = true;
    let start = 0;
    if (n & 1) {
      if (s[0] === 'b') ok = false;
      start = 1;
    }
    for (let i = start; i + 1 < n && ok; i += 2) {
      if (s[i] !== '?' && s[i] === s[i + 1]) ok = false;
    }
    out.push(ok ? 'YES' : 'NO');
  }
  console.log(out.join('\n'));
}
solve();

