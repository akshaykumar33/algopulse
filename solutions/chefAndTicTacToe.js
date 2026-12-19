'use strict';
const fs = require('fs');
function solve() {
  const tokens = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
  let ptr = 0;
  if (ptr >= tokens.length || tokens[0] === '') return;
  const T = parseInt(tokens[ptr++], 10);
  const out = [];
  const dirs = [[0, 1], [1, 0], [1, 1], [1, -1]];
  for (let tc = 0; tc < T; tc++) {
    const n = parseInt(tokens[ptr++], 10);
    const k = parseInt(tokens[ptr++], 10);
    const grid = new Array(n);
    for (let i = 0; i < n; i++) grid[i] = tokens[ptr++].split('');
    let ok = false;
    function check(r, c) {
      for (const [dr, dc] of dirs) {
        let cnt = 1;
        let nr = r + dr, nc = c + dc;
        while (nr >= 0 && nr < n && nc >= 0 && nc < n && grid[nr][nc] === 'X') {
          cnt++; nr += dr; nc += dc;
        }
        nr = r - dr; nc = c - dc;
        while (nr >= 0 && nr < n && nc >= 0 && nc < n && grid[nr][nc] === 'X') {
          cnt++; nr -= dr; nc -= dc;
        }
        if (cnt >= k) return true;
      }
      return false;
    }
    for (let r = 0; r < n && !ok; r++) {
      for (let c = 0; c < n && !ok; c++) {
        if (grid[r][c] === '.') {
          grid[r][c] = 'X';
          if (check(r, c)) ok = true;
          grid[r][c] = '.';
        }
      }
    }
    out.push(ok ? 'YES' : 'NO');
  }
  console.log(out.join('\n'));
}
solve();

