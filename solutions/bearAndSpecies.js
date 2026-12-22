const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;

const MOD = 1000000007;

function solve() {
  if (data.length === 0 || data[0] === '') return;
  const T = parseInt(data[ptr++], 10);
  const out = [];
  const dr = [-1, 1, 0, 0];
  const dc = [0, 0, -1, 1];
  for (let tc = 0; tc < T; tc++) {
    const n = parseInt(data[ptr++], 10);
    const grid = new Array(n);
    for (let i = 0; i < n; i++) grid[i] = data[ptr++];
    const vis = new Uint8Array(n * n);
    const qr = new Int32Array(n * n);
    const qc = new Int32Array(n * n);
    let ans = 1;
    for (let i = 0; i < n; i++) {
      for (let j = 0; j < n; j++) {
        const idx = i * n + j;
        if (vis[idx] || grid[i][j] === '.') continue;
        let head = 0;
        let tail = 0;
        qr[tail] = i;
        qc[tail] = j;
        tail++;
        vis[idx] = 1;
        let hasB = false;
        let hasP = false;
        let hasG = false;
        let size = 0;
        while (head < tail) {
          const r = qr[head];
          const c = qc[head];
          head++;
          size++;
          const ch = grid[r][c];
          if (ch === 'B') hasB = true;
          else if (ch === 'P') hasP = true;
          else if (ch === 'G') hasG = true;
          for (let d = 0; d < 4; d++) {
            const nr = r + dr[d];
            const nc = c + dc[d];
            if (nr < 0 || nr >= n || nc < 0 || nc >= n) continue;
            const nidx = nr * n + nc;
            if (!vis[nidx] && grid[nr][nc] !== '.') {
              vis[nidx] = 1;
              qr[tail] = nr;
              qc[tail] = nc;
              tail++;
            }
          }
        }
        if (size === 1) {
          if (!hasB && !hasP && !hasG) ans = (ans * 3) % MOD;
        } else {
          if (hasG || (hasB && hasP)) {
            ans = 0;
          } else if (!hasB && !hasP) {
            ans = (ans * 2) % MOD;
          }
        }
        if (ans === 0) break;
      }
      if (ans === 0) break;
    }
    out.push(ans);
  }
  console.log(out.join('\n'));
}

solve();
