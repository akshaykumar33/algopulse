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
    const y1 = parseInt(tokens[ptr++], 10);
    const y2 = parseInt(tokens[ptr++], 10);
    const z1 = parseInt(tokens[ptr++], 10);
    const z2 = parseInt(tokens[ptr++], 10);
    out.push(x2 >= x1 && y2 >= y1 && z2 <= z1 ? 'YES' : 'NO');
  }
  console.log(out.join('\n'));
}

solve();
