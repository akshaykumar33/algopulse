const fs = require('fs');
const raw = fs.readFileSync(0, 'utf-8').trim();
const tokens = raw ? raw.split(/\s+/) : [];
let ptr = 0;

function solve() {
  if (ptr >= tokens.length) return;
  const t = parseInt(tokens[ptr++], 10);
  const out = [];
  for (let tc = 0; tc < t; tc++) {
    const n = parseInt(tokens[ptr++], 10);
    const x = parseInt(tokens[ptr++], 10) - 1;
    const y = parseInt(tokens[ptr++], 10) - 1;
    const a = new Int32Array(n);
    const b = new Int32Array(n);
    for (let i = 0; i < n; i++) a[i] = parseInt(tokens[ptr++], 10);
    for (let i = 0; i < n; i++) b[i] = parseInt(tokens[ptr++], 10);
    const bx = b[x];
    const by = b[y];
    const lo = bx < by ? bx : by;
    const hi = bx > by ? bx : by;
    let midSum = 0;
    for (let i = 0; i < n; i++) {
      if (b[i] > lo && b[i] < hi) {
        midSum += a[i];
      }
    }
    const ans = a[x] * a[y] + (a[x] + a[y]) * midSum;
    out.push(ans);
  }
  console.log(out.join('\n'));
}

solve();
