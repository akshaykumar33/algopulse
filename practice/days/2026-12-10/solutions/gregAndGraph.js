const fs = require('fs');
const buf = fs.readFileSync(0);
let pos = 0;

function nextInt() {
  while (pos < buf.length && buf[pos] <= 32) pos++;
  let res = 0;
  while (pos < buf.length && buf[pos] > 32) {
    res = res * 10 + (buf[pos] - 48);
    pos++;
  }
  return res;
}

function solve() {
  if (buf.length === 0) return;
  const n = nextInt();
  const dist = new Int32Array(n * n);
  for (let i = 0; i < n * n; i++) {
    dist[i] = nextInt();
  }
  const order = new Int32Array(n);
  for (let i = 0; i < n; i++) {
    order[n - 1 - i] = nextInt() - 1;
  }
  const ans = new Array(n);
  for (let k = 0; k < n; k++) {
    const w = order[k];
    const rowW = w * n;
    for (let i = 0; i < n; i++) {
      const rowI = i * n;
      const diw = dist[rowI + w];
      for (let j = 0; j < n; j++) {
        const cand = diw + dist[rowW + j];
        if (cand < dist[rowI + j]) {
          dist[rowI + j] = cand;
        }
      }
    }
    let sum = 0;
    for (let a = 0; a <= k; a++) {
      const rowU = order[a] * n;
      for (let b = 0; b <= k; b++) {
        sum += dist[rowU + order[b]];
      }
    }
    ans[n - 1 - k] = sum;
  }
  process.stdout.write(ans.join(' ') + '\n');
}

solve();
