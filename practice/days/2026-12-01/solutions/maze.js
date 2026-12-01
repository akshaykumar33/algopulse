'use strict';
const fs = require('fs');

function solve() {
  const data = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
  let ptr = 0;
  const n = parseInt(data[ptr++], 10);
  const m = parseInt(data[ptr++], 10);
  const k = parseInt(data[ptr++], 10);
  const grid = new Array(n);
  let empty = 0;
  let sr = -1;
  let sc = -1;
  for (let r = 0; r < n; r++) {
    const row = data[ptr++].split('');
    grid[r] = row;
    for (let c = 0; c < m; c++) {
      if (row[c] === '.') {
        empty++;
        if (sr === -1) {
          sr = r;
          sc = c;
        }
      }
    }
  }
  let keep = empty - k;
  const vis = new Uint8Array(n * m);
  const q = new Int32Array(n * m);
  let head = 0;
  let tail = 0;
  if (keep > 0 && sr !== -1) {
    const start = sr * m + sc;
    vis[start] = 1;
    q[tail++] = start;
    keep--;
    const dr = [-1, 1, 0, 0];
    const dc = [0, 0, -1, 1];
    while (head < tail && keep > 0) {
      const cur = q[head++];
      const r = (cur / m) | 0;
      const c = cur % m;
      for (let d = 0; d < 4; d++) {
        const nr = r + dr[d];
        const nc = c + dc[d];
        if (nr >= 0 && nr < n && nc >= 0 && nc < m) {
          const nxt = nr * m + nc;
          if (!vis[nxt] && grid[nr][nc] === '.') {
            vis[nxt] = 1;
            q[tail++] = nxt;
            keep--;
            if (keep === 0) break;
          }
        }
      }
    }
  }
  const out = new Array(n);
  for (let r = 0; r < n; r++) {
    const row = grid[r];
    for (let c = 0; c < m; c++) {
      if (row[c] === '.' && !vis[r * m + c]) row[c] = 'X';
    }
    out[r] = row.join('');
  }
  process.stdout.write(out.join('\n') + '\n');
}

solve();
