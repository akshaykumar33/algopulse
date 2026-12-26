const fs = require('fs');
const data = fs.readFileSync(0, 'utf-8').trim();
const tokens = data.length ? data.split(/\s+/) : [];
let ptr = 0;
const nextInt = () => Number(tokens[ptr++]);

function key(x, y) {
  return (x + 3000000) * 10000000 + (y + 3000000);
}

function solve() {
  const n = nextInt();
  if (n === 0) {
    console.log(4);
    return;
  }
  if (n === 1) {
    console.log(3);
    return;
  }
  const xs = new Int32Array(n);
  const ys = new Int32Array(n);
  const pts = new Set();
  for (let i = 0; i < n; i++) {
    const x = nextInt();
    const y = nextInt();
    xs[i] = x;
    ys[i] = y;
    pts.add(key(x, y));
  }
  let ans = 2;
  for (let i = 0; i < n && ans > 0; i++) {
    const x1 = xs[i];
    const y1 = ys[i];
    for (let j = i + 1; j < n && ans > 0; j++) {
      const x2 = xs[j];
      const y2 = ys[j];
      const dx = x2 - x1;
      const dy = y2 - y1;
      let f1 = 0;
      if (pts.has(key(x1 - dy, y1 + dx))) f1++;
      if (pts.has(key(x2 - dy, y2 + dx))) f1++;
      if (2 - f1 < ans) ans = 2 - f1;
      if (ans === 0) break;
      let f2 = 0;
      if (pts.has(key(x1 + dy, y1 - dx))) f2++;
      if (pts.has(key(x2 + dy, y2 - dx))) f2++;
      if (2 - f2 < ans) ans = 2 - f2;
    }
  }
  console.log(ans);
}

solve();
