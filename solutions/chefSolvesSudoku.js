'use strict';
const fs = require('fs');
function solve() {
  const tokens = fs.readFileSync(0, 'utf8').match(/[1-9.]/g);
  if (!tokens || tokens.length === 0) return;
  let ptr = 0;
  const rawFirst = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
  const T = parseInt(rawFirst[0], 10);
  const out = [];
  for (let tc = 0; tc < T; tc++) {
    ptr++;
    const grid = Array.from({ length: 9 }, () => new Int32Array(9));
    const row = new Int32Array(9);
    const col = new Int32Array(9);
    const box = new Int32Array(9);
    const empties = [];
    for (let r = 0; r < 9; r++) {
      for (let c = 0; c < 9; c++) {
        const ch = tokens[ptr++];
        if (ch === '.') {
          empties.push(r * 9 + c);
        } else {
          const d = ch.charCodeAt(0) - 48;
          const bit = 1 << d;
          grid[r][c] = d;
          row[r] |= bit;
          col[c] |= bit;
          box[((r / 3) | 0) * 3 + ((c / 3) | 0)] |= bit;
        }
      }
    }
    function dfs(idx) {
      if (idx === empties.length) return true;
      const cell = empties[idx];
      const r = (cell / 9) | 0, c = cell % 9;
      const b = ((r / 3) | 0) * 3 + ((c / 3) | 0);
      let avail = (~(row[r] | col[c] | box[b])) & 0x3fe;
      while (avail) {
        const bit = avail & -avail;
        const d = Math.clz32(bit) ^ 31;
        grid[r][c] = d;
        row[r] |= bit; col[c] |= bit; box[b] |= bit;
        if (dfs(idx + 1)) return true;
        row[r] ^= bit; col[c] ^= bit; box[b] ^= bit;
        avail ^= bit;
      }
      grid[r][c] = 0;
      return false;
    }
    dfs(0);
    for (let r = 0; r < 9; r++) out.push('[' + grid[r].join(' ') + ']');
  }
  console.log(out.join('\n'));
}
solve();

