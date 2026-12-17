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
    let total = (n * (n + 1)) / 2;
    let need = 0;
    for (let i = n - 1; i >= 0; i--) {
      if (s[i] === '1' && need + 1 <= i) {
        total -= i + 1;
        need++;
      } else if (need > 0) {
        need--;
      }
    }
    out.push(total);
  }
  console.log(out.join('\n'));
}
solve();
