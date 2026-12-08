const fs = require('fs');
const toks = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

function solve() {
  if (!toks[0]) return;
  const T = parseInt(toks[ptr++], 10);
  const out = [];
  const has = new Uint8Array(101 * 101);
  for (let t = 0; t < T; t++) {
    const n = parseInt(toks[ptr++], 10);
    const xs = new Int32Array(n);
    const ys = new Int32Array(n);
    has.fill(0);
    for (let i = 0; i < n; i++) {
      xs[i] = parseInt(toks[ptr++], 10) + 50;
      ys[i] = parseInt(toks[ptr++], 10) + 50;
      has[xs[i] * 101 + ys[i]] = 1;
    }
    let cnt = 0;
    for (let i = 0; i < n; i++) {
      const x1 = xs[i];
      const y1 = ys[i];
      for (let j = i + 1; j < n; j++) {
        const x2 = xs[j];
        const y2 = ys[j];
        const dx = x2 - x1;
        const dy = y2 - y1;
        const x3 = x2 - dy, y3 = y2 + dx;
        const x4 = x1 - dy, y4 = y1 + dx;
        if (x3 >= 0 && x3 <= 100 && y3 >= 0 && y3 <= 100 && x4 >= 0 && x4 <= 100 && y4 >= 0 && y4 <= 100) {
          if (has[x3 * 101 + y3] && has[x4 * 101 + y4]) cnt++;
        }
        const a3 = x2 + dy, b3 = y2 - dx;
        const a4 = x1 + dy, b4 = y1 - dx;
        if (a3 >= 0 && a3 <= 100 && b3 >= 0 && b3 <= 100 && a4 >= 0 && a4 <= 100 && b4 >= 0 && b4 <= 100) {
          if (has[a3 * 101 + b3] && has[a4 * 101 + b4]) cnt++;
        }
      }
    }
    out.push(cnt / 4);
  }
  console.log(out.join('\n'));
}

solve();
