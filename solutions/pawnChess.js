const fs = require('fs');

function solve() {
  const g = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
  if (g.length < 8) return;
  let minA = 8;
  let minB = 8;
  for (let col = 0; col < 8; col++) {
    for (let row = 0; row < 8; row++) {
      const ch = g[row][col];
      if (ch !== '.') {
        if (ch === 'W' && row < minA) minA = row;
        break;
      }
    }
    for (let row = 7; row >= 0; row--) {
      const ch = g[row][col];
      if (ch !== '.') {
        if (ch === 'B' && 7 - row < minB) minB = 7 - row;
        break;
      }
    }
  }
  console.log(minA <= minB ? 'A' : 'B');
}

solve();
