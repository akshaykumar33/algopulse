'use strict';
const fs = require('fs');
function solve() {
  const tokens = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
  let ptr = 0;
  if (ptr >= tokens.length || tokens[0] === '') return;
  const T = parseInt(tokens[ptr++], 10);
  const out = [];
  for (let tc = 0; tc < T; tc++) {
    const p = parseInt(tokens[ptr++], 10);
    const m = parseInt(tokens[ptr++], 10);
    const v = parseInt(tokens[ptr++], 10);
    const eff = m - (p - 1);
    out.push((eff > 0 ? eff : 0) * v);
  }
  console.log(out.join('\n'));
}
solve();
