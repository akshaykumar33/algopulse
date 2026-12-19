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
    const p = s.indexOf('0');
    if (p === -1) {
      out.push('1 ' + n + ' 1 1');
      continue;
    }
    const len = n - p;
    let bestL = 0, bestXor = '';
    for (let l = 0; l < p; l++) {
      let cur = '';
      for (let j = 0; j < len; j++) {
        cur += s[p + j] === s[l + j] ? '0' : '1';
      }
      if (cur > bestXor) {
        bestXor = cur;
        bestL = l;
      }
    }
    out.push('1 ' + n + ' ' + (bestL + 1) + ' ' + (bestL + len));
  }
  console.log(out.join('\n'));
}
solve();

