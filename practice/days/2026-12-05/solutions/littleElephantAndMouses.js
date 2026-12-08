const fs = require('fs');
const toks = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

function solve() {
  if (!toks[0]) return;
  const T = parseInt(toks[ptr++], 10);
  const out = [];
  for (let t = 0; t < T; t++) {
    const n = parseInt(toks[ptr++], 10);
    const m = parseInt(toks[ptr++], 10);
    const a = Array.from({ length: n }, () => new Uint8Array(m));
    for (let i = 0; i < n; i++) {
      const s = toks[ptr++];
      for (let j = 0; j < m; j++) a[i][j] = s.charCodeAt(j) - 48;
    }
    const g = (r, c) => (r >= 0 && r < n && c >= 0 && c < m ? a[r][c] : 0);
    const dp0 = Array.from({ length: n }, () => new Int32Array(m).fill(1e9));
    const dp1 = Array.from({ length: n }, () => new Int32Array(m).fill(1e9));
    const base = a[0][0] + g(0, 1) + g(1, 0);
    dp0[0][0] = base;
    dp1[0][0] = base;
    for (let r = 0; r < n; r++) {
      for (let c = 0; c < m; c++) {
        if (r === 0 && c === 0) continue;
        if (r > 0) {
          const fromTop = dp0[r - 1][c] + g(r, c - 1) + g(r, c + 1) + g(r + 1, c);
          const fromLeft = dp1[r - 1][c] + g(r, c + 1) + g(r + 1, c);
          dp0[r][c] = fromTop < fromLeft ? fromTop : fromLeft;
        }
        if (c > 0) {
          const fromTop = dp0[r][c - 1] + g(r, c + 1) + g(r + 1, c);
          const fromLeft = dp1[r][c - 1] + g(r - 1, c) + g(r, c + 1) + g(r + 1, c);
          dp1[r][c] = fromTop < fromLeft ? fromTop : fromLeft;
        }
      }
    }
    out.push(Math.min(dp0[n - 1][m - 1], dp1[n - 1][m - 1]));
  }
  console.log(out.join('\n'));
}

solve();
