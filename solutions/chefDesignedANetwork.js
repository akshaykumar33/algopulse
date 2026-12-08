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
    const maxE = (n * (n + 1)) / 2;
    if (m < n - 1 || m > maxE) {
      out.push(-1);
    } else if (n === 1) {
      out.push(m === 0 ? 0 : 1);
    } else if (n === 2) {
      out.push(m === 1 ? 1 : 2);
    } else if (m <= n + 1) {
      out.push(2);
    } else if (m <= 2 * n) {
      out.push(3);
    } else {
      out.push(Math.floor((2 * m - 1) / n));
    }
  }
  console.log(out.join('\n'));
}

solve();
