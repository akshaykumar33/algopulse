const fs = require('fs');
const toks = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

function solve() {
  if (!toks[0]) return;
  const MAX = 100005;
  const isP = new Uint8Array(MAX + 1).fill(1);
  isP[0] = 0;
  isP[1] = 0;
  for (let i = 2; i * i <= MAX; i++) {
    if (isP[i]) {
      for (let j = i * i; j <= MAX; j += i) isP[j] = 0;
    }
  }
  const dist = new Int32Array(MAX + 1);
  let nxt = MAX;
  for (let i = MAX; i >= 0; i--) {
    if (isP[i]) nxt = i;
    dist[i] = nxt - i;
  }
  const n = parseInt(toks[ptr++], 10);
  const m = parseInt(toks[ptr++], 10);
  const rowSum = new Int32Array(n);
  const colSum = new Int32Array(m);
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < m; j++) {
      const d = dist[parseInt(toks[ptr++], 10)];
      rowSum[i] += d;
      colSum[j] += d;
    }
  }
  let ans = 1e9;
  for (let i = 0; i < n; i++) if (rowSum[i] < ans) ans = rowSum[i];
  for (let j = 0; j < m; j++) if (colSum[j] < ans) ans = colSum[j];
  console.log(ans);
}

solve();
