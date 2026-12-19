'use strict';
const fs = require('fs');
function solve() {
  const tokens = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
  let ptr = 0;
  if (ptr >= tokens.length || tokens[0] === '') return;
  const T = parseInt(tokens[ptr++], 10);
  const out = [];
  const TOTAL = 1e9;
  for (let tc = 0; tc < T; tc++) {
    const m = parseInt(tokens[ptr++], 10);
    const p = parseFloat(tokens[ptr++]);
    const negPow = Math.pow(-p, m);
    const chef = TOTAL * (1 - negPow) / (1 + p);
    const other = TOTAL - chef;
    out.push(chef.toFixed(6) + ' ' + other.toFixed(6));
  }
  console.log(out.join('\n'));
}
solve();

