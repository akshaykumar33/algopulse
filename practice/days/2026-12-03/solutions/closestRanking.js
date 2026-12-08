const fs = require('fs');
const toks = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

function solve() {
  if (!toks[0]) return;
  const T = parseInt(toks[ptr++], 10);
  const out = [];
  for (let tc = 0; tc < T; tc++) {
    const n = parseInt(toks[ptr++], 10);
    const m = parseInt(toks[ptr++], 10);
    const w = Array.from({ length: m }, () => new Int32Array(m));
    const pos = new Int32Array(m);
    for (let v = 0; v < n; v++) {
      for (let i = 0; i < m; i++) {
        pos[parseInt(toks[ptr++], 10) - 1] = i;
      }
      for (let a = 0; a < m; a++) {
        for (let b = 0; b < m; b++) {
          if (pos[a] > pos[b]) w[a][b]++;
        }
      }
    }
    const size = 1 << m;
    const dp = new Int32Array(size).fill(1e9);
    dp[0] = 0;
    for (let mask = 0; mask < size; mask++) {
      const cur = dp[mask];
      if (cur >= 1e9) continue;
      for (let x = 0; x < m; x++) {
        if (mask & (1 << x)) continue;
        let add = 0;
        for (let y = 0; y < m; y++) {
          if (mask & (1 << y)) add += w[y][x];
        }
        const nmask = mask | (1 << x);
        const val = cur + add;
        if (val < dp[nmask]) dp[nmask] = val;
      }
    }
    const res = new Int32Array(m);
    let mask = size - 1;
    for (let i = m - 1; i >= 0; i--) {
      for (let x = 0; x < m; x++) {
        if (!(mask & (1 << x))) continue;
        const pmask = mask ^ (1 << x);
        let add = 0;
        for (let y = 0; y < m; y++) {
          if (pmask & (1 << y)) add += w[y][x];
        }
        if (dp[pmask] + add === dp[mask]) {
          res[i] = x + 1;
          mask = pmask;
          break;
        }
      }
    }
    out.push(dp[size - 1] + ': ' + res.join(' '));
  }
  console.log(out.join('\n'));
}

solve();
