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
    const left = y1 * x2;
    const right = y2 * x1;
    if (left < right) out.push(-1);
    else if (left > right) out.push(1);
    else out.push(0);
  }
  console.log(out.join('\n'));
}

solve();
