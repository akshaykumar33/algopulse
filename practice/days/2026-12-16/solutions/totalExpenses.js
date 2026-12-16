'use strict';

const fs = require('fs');

function solve() {
  const tokens = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
  let ptr = 0;
  if (ptr >= tokens.length || tokens[0] === '') return;
  const T = parseInt(tokens[ptr++], 10);
  const out = [];
  for (let tc = 0; tc < T; tc++) {
    const q = parseFloat(tokens[ptr++]);
    const p = parseFloat(tokens[ptr++]);
    let tot = q * p;
    if (q > 1000) tot *= 0.9;
    out.push(tot.toFixed(6));
  }
  console.log(out.join('\n'));
}

solve();
