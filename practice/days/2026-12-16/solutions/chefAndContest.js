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
    const p = parseInt(tokens[ptr++], 10);
    const q = parseInt(tokens[ptr++], 10);
    const a = x + 10 * p;
    const b = y + 10 * q;
    if (a < b) out.push('Chef');
    else if (a > b) out.push('Chefina');
    else out.push('Draw');
  }
  console.log(out.join('\n'));
}

solve();
