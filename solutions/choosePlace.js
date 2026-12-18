'use strict';
const fs = require('fs');
function solve() {
  const lines = fs.readFileSync(0, 'utf8').trim().split(/\r?\n/);
  if (lines.length < 6) return;
  const w = [
    [3, 3, 0, 4, 4, 0, 3, 3],
    [3, 3, 0, 4, 4, 0, 3, 3],
    [2, 2, 0, 3, 3, 0, 2, 2],
    [2, 2, 0, 3, 3, 0, 2, 2],
    [1, 1, 0, 2, 2, 0, 1, 1],
    [1, 1, 0, 2, 2, 0, 1, 1]
  ];
  let bestR = -1, bestC = -1, bestW = -1;
  for (let r = 0; r < 6; r++) {
    for (let c = 0; c < 8; c++) {
      if (lines[r][c] === '.' && w[r][c] > bestW) {
        bestW = w[r][c];
        bestR = r;
        bestC = c;
      }
    }
  }
  const grid = lines.slice(0, 6).map(l => l.split(''));
  if (bestR !== -1) grid[bestR][bestC] = 'P';
  console.log(grid.map(r => r.join('')).join('\n'));
}
solve();

