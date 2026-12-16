'use strict';

const fs = require('fs');

function solve() {
  const tokens = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
  if (tokens.length < 3 || tokens[0] === '') return;
  const n = parseInt(tokens[0], 10);
  const m = parseInt(tokens[1], 10);
  const grid = new Array(n);
  let sr = 0, sc = 0, tr = 0, tc = 0;
  for (let i = 0; i < n; i++) {
    grid[i] = tokens[2 + i];
    for (let j = 0; j < m; j++) {
      if (grid[i][j] === 'S') { sr = i; sc = j; }
      else if (grid[i][j] === 'T') { tr = i; tc = j; }
    }
  }
  const total = n * m * 12;
  const dist = new Int32Array(total).fill(-1);
  const q = new Int32Array(total);
  let qh = 0, qt = 0;
  const dr = [-1, 1, 0, 0];
  const dc = [0, 0, -1, 1];
  for (let d = 0; d < 4; d++) {
    const nr = sr + dr[d];
    const nc = sc + dc[d];
    if (nr >= 0 && nr < n && nc >= 0 && nc < m && grid[nr][nc] !== '#') {
      if (nr === tr && nc === tc) {
        console.log(1);
        return;
      }
      const st = ((nr * m + nc) * 4 + d) * 3;
      dist[st] = 1;
      q[qt++] = st;
    }
  }
  while (qh < qt) {
    const u = q[qh++];
    const curD = dist[u];
    const streak = (u % 3) + 1;
    const tmp = Math.floor(u / 3);
    const dir = tmp % 4;
    const cell = Math.floor(tmp / 4);
    const r = Math.floor(cell / m);
    const c = cell % m;
    for (let d = 0; d < 4; d++) {
      const ns = d === dir ? streak + 1 : 1;
      if (ns > 3) continue;
      const nr = r + dr[d];
      const nc = c + dc[d];
      if (nr >= 0 && nr < n && nc >= 0 && nc < m && grid[nr][nc] !== '#') {
        if (nr === tr && nc === tc) {
          console.log(curD + 1);
          return;
        }
        const nst = ((nr * m + nc) * 4 + d) * 3 + (ns - 1);
        if (dist[nst] === -1) {
          dist[nst] = curD + 1;
          q[qt++] = nst;
        }
      }
    }
  }
  console.log(-1);
}

solve();
