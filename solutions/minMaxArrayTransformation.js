const fs = require('fs');
const toks = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

function solve() {
  if (!toks[0]) return;
  const T = parseInt(toks[ptr++], 10);
  const out = [];
  for (let t = 0; t < T; t++) {
    const n = parseInt(toks[ptr++], 10);
    const a = new Int32Array(n);
    const b = new Int32Array(n);
    for (let i = 0; i < n; i++) a[i] = parseInt(toks[ptr++], 10);
    for (let i = 0; i < n; i++) b[i] = parseInt(toks[ptr++], 10);
    const dMin = new Int32Array(n);
    const dMax = new Int32Array(n);
    let j = 0;
    for (let i = 0; i < n; i++) {
      while (b[j] < a[i]) j++;
      dMin[i] = b[j] - a[i];
    }
    let split = n - 1;
    for (let i = n - 1; i >= 0; i--) {
      if (i < n - 1 && a[i + 1] > b[i]) split = i;
      dMax[i] = b[split] - a[i];
    }
    out.push(dMin.join(' '));
    out.push(dMax.join(' '));
  }
  console.log(out.join('\n'));
}

solve();
