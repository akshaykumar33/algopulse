'use strict';
const fs = require('fs');
function solve() {
  const tokens = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
  let ptr = 0;
  if (ptr >= tokens.length || tokens[0] === '') return;
  const T = parseInt(tokens[ptr++], 10);
  const out = [];
  for (let tc = 0; tc < T; tc++) {
    const p1 = tokens[ptr++], p2 = tokens[ptr++], p3 = tokens[ptr++];
    const x = tokens[ptr++], y = tokens[ptr++];
    if (p1 === x || p1 === y) out.push(p1);
    else out.push(p2);
  }
  console.log(out.join('\n'));
}
solve();
