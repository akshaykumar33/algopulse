'use strict';
const fs = require('fs');
function solve() {
  const tokens = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
  let ptr = 0;
  if (ptr >= tokens.length || tokens[0] === '') return;
  const T = parseInt(tokens[ptr++], 10);
  const out = [];
  for (let tc = 0; tc < T; tc++) {
    const x = parseInt(tokens[ptr++], 10);
    const y = parseInt(tokens[ptr++], 10);
    const z = parseInt(tokens[ptr++], 10);
    if (x + y < z) out.push('PLANEBUS');
    else if (x + y > z) out.push('TRAIN');
    else out.push('EQUAL');
  }
  console.log(out.join('\n'));
}
solve();
