const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;

function solve() {
  const T = Number(data[ptr++]);
  const out = [];
  for (let t = 0; t < T; t++) {
    const n = Number(data[ptr++]);
    const m = Number(data[ptr++]);
    const x = Number(data[ptr++]);
    const y = Number(data[ptr++]);
    const mx = n + m;
    const mask = new Uint8Array(mx + 1);
    for (let i = 0; i < x; i++) mask[Number(data[ptr++])] |= 1;
    for (let i = 0; i < y; i++) mask[Number(data[ptr++])] |= 2;
    let cA = 0;
    let cB = 0;
    let tot = 0;
    let sum = 0;
    const lim = mx - 1;
    for (let v = mx; v >= 1 && tot < lim; v--) {
      const k = mask[v];
      if (k === 0) continue;
      if (k === 1) {
        if (cA < n) {
          cA++;
          tot++;
          sum += v;
        }
      } else if (k === 2) {
        if (cB < m) {
          cB++;
          tot++;
          sum += v;
        }
      } else {
        tot++;
        sum += v;
      }
    }
    out.push(sum);
  }
  console.log(out.join('\n'));
}

solve();
