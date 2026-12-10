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
  const t = nextInt();
  const out = [];
  for (let tc = 0; tc < t; tc++) {
    const n = nextInt();
    const b = new Int32Array(n);
    for (let i = 0; i < n; i++) {
      b[i] = nextInt();
    }
    const suf = new Int32Array(n);
    suf[n - 1] = b[n - 1] - (n - 1);
    for (let i = n - 2; i >= 0; i--) {
      const val = b[i] - i;
      suf[i] = val > suf[i + 1] ? val : suf[i + 1];
    }
    let leftBest = b[0];
    let ans = -1000000000;
    for (let j = 1; j < n - 1; j++) {
      const cand = leftBest + b[j] + suf[j + 1];
      if (cand > ans) ans = cand;
      const curLeft = b[j] + j;
      if (curLeft > leftBest) leftBest = curLeft;
    }
    out.push(ans);
  }
  process.stdout.write(out.join('\n') + '\n');
}

solve();
