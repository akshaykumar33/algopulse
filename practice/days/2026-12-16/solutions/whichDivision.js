'use strict';

const fs = require('fs');

function solve() {
  const tokens = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
  let ptr = 0;
  if (ptr >= tokens.length || tokens[0] === '') return;
  const T = parseInt(tokens[ptr++], 10);
  const out = [];
  for (let tc = 0; tc < T; tc++) {
    const r = parseInt(tokens[ptr++], 10);
    if (r >= 2000) out.push(1);
    else if (r >= 1600) out.push(2);
    else out.push(3);
  }
  console.log(out.join('\n'));
}

solve();
