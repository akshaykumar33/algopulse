'use strict';

const fs = require('fs');

function solve() {
  const tokens = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
  let ptr = 0;
  if (ptr >= tokens.length || tokens[0] === '') return;
  const n = parseInt(tokens[ptr++], 10);
  const m = parseInt(tokens[ptr++], 10);
  const cells = Array.from({ length: n + 1 }, (_, i) => i === 0 ? [] : [[i, i]]);
  for (let e = 1; e <= m; e++) {
    const u = parseInt(tokens[ptr++], 10);
    const v = parseInt(tokens[ptr++], 10);
    const col = n + e;
    cells[u].push([u, col]);
    cells[v].push([v, col]);
  }
  const out = [];
  for (let i = 1; i <= n; i++) {
    out.push(String(cells[i].length));
    for (let j = 0; j < cells[i].length; j++) {
      out.push(cells[i][j][0] + ' ' + cells[i][j][1]);
    }
  }
  console.log(out.join('\n'));
}

solve();
