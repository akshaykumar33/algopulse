'use strict';
const fs = require('fs');
function solve() {
  const buf = fs.readFileSync(0);
  let pos = 0;
  const len = buf.length;
  function nextInt() {
    while (pos < len && buf[pos] <= 32) pos++;
    let v = 0;
    while (pos < len && buf[pos] > 32) v = v * 10 + (buf[pos++] - 48);
    return v;
  }
  while (pos < len && buf[pos] <= 32) pos++;
  if (pos >= len) return;
  const T = nextInt();
  const out = [];
  const kn = [[-2, -1], [-2, 1], [-1, -2], [-1, 2], [1, -2], [1, 2], [2, -1], [2, 1]];
  function attacks(qr, qc, r, c) {
    return qr === r || qc === c || Math.abs(qr - r) === Math.abs(qc - c);
  }
  const cands = [];
  for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) cands.push([r, c]);
  for (let tc = 0; tc < T; tc++) {
    const x = nextInt() - 1;
    const y = nextInt() - 1;
    const nbrs = [];
    for (let dr = -1; dr <= 1; dr++) {
      for (let dc = -1; dc <= 1; dc++) {
        if (dr === 0 && dc === 0) continue;
        const nr = x + dr, nc = y + dc;
        if (nr >= 0 && nr < 8 && nc >= 0 && nc < 8) nbrs.push([nr, nc]);
      }
    }
    const safe = [];
    for (const [r, c] of cands) {
      if (r === x && c === y) continue;
      if (!attacks(r, c, x, y)) safe.push([r, c]);
    }
    const grid = Array.from({ length: 8 }, () => new Int32Array(8));
    grid[x][y] = 1;
    let placed = null;
    for (let i = 0; i < safe.length && !placed; i++) {
      const [r1, c1] = safe[i];
      if (nbrs.every(([nr, nc]) => attacks(r1, c1, nr, nc))) placed = [[r1, c1]];
    }
    for (let i = 0; i < safe.length && !placed; i++) {
      const [r1, c1] = safe[i];
      if (nbrs.every(([nr, nc]) => !attacks(r1, c1, nr, nc))) continue;
      for (let j = i + 1; j < safe.length; j++) {
        const [r2, c2] = safe[j];
        if (nbrs.every(([nr, nc]) => attacks(r1, c1, nr, nc) || attacks(r2, c2, nr, nc))) {
          placed = [[r1, c1], [r2, c2]];
          break;
        }
      }
    }
    for (const [r, c] of placed) grid[r][c] = 2;
    for (let r = 0; r < 8; r++) out.push(grid[r].join(' '));
  }
  console.log(out.join('\n'));
}
solve();

