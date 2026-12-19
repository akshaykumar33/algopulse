'use strict';
const fs = require('fs');
function solve() {
  const tokens = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
  let ptr = 0;
  if (ptr >= tokens.length || tokens[0] === '') return;
  const n = parseInt(tokens[ptr++], 10);
  const q = parseInt(tokens[ptr++], 10);
  const row = new Float64Array(n + 1);
  const col = new Float64Array(n + 1);
  let maxR = 0, maxC = 0;
  for (let i = 0; i < q; i++) {
    const op = tokens[ptr++];
    const idx = parseInt(tokens[ptr++], 10);
    const val = parseInt(tokens[ptr++], 10);
    if (op === 'RowAdd') {
      row[idx] += val;
      if (row[idx] > maxR) maxR = row[idx];
    } else {
      col[idx] += val;
      if (col[idx] > maxC) maxC = col[idx];
    }
  }
  console.log(maxR + maxC);
}
solve();

