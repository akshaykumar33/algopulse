'use strict';
const fs = require('fs');
function solve() {
  const tokens = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
  let ptr = 0;
  if (ptr >= tokens.length || tokens[0] === '') return;
  const T = parseInt(tokens[ptr++], 10);
  const out = [];
  for (let tc = 0; tc < T; tc++) {
    const x1 = parseInt(tokens[ptr++], 10);
    const x2 = parseInt(tokens[ptr++], 10);
    const x3 = parseInt(tokens[ptr++], 10);
    const v1 = parseInt(tokens[ptr++], 10);
    const v2 = parseInt(tokens[ptr++], 10);
    const d1 = Math.abs(x3 - x1) * v2;
    const d2 = Math.abs(x2 - x3) * v1;
    if (d1 < d2) out.push('Chef');
    else if (d1 > d2) out.push('Kefa');
    else out.push('Draw');
  }
  console.log(out.join('\n'));
}
solve();
