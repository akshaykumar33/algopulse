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
    const r = new Int32Array(n);
    for (let i = 0; i < n; i++) r[i] = parseInt(toks[ptr++], 10);
    const chg = Array.from({ length: n }, () => new Int32Array(m));
    for (let i = 0; i < n; i++) {
      for (let j = 0; j < m; j++) chg[i][j] = parseInt(toks[ptr++], 10);
    }
    const bestRat = new Int32Array(n).fill(-2e9);
    const bestRatM = new Int32Array(n);
    const bestRnk = new Int32Array(n).fill(1e9);
    const bestRnkM = new Int32Array(n);
    const ord = Array.from({ length: n }, (_, i) => i);
    for (let j = 0; j < m; j++) {
      for (let i = 0; i < n; i++) {
        r[i] += chg[i][j];
        if (r[i] > bestRat[i]) {
          bestRat[i] = r[i];
          bestRatM[i] = j;
        }
      }
      ord.sort((a, b) => r[b] - r[a]);
      let rank = 1;
      for (let k = 0; k < n; k++) {
        if (k > 0 && r[ord[k]] < r[ord[k - 1]]) rank = k + 1;
        const idx = ord[k];
        if (rank < bestRnk[idx]) {
          bestRnk[idx] = rank;
          bestRnkM[idx] = j;
        }
      }
    }
    let ans = 0;
    for (let i = 0; i < n; i++) if (bestRatM[i] !== bestRnkM[i]) ans++;
    out.push(ans);
  }
  console.log(out.join('\n'));
}

solve();
