const fs = require('fs');
const toks = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

function solve() {
  if (!toks[0]) return;
  const n = parseInt(toks[ptr++], 10);
  const a = new Int32Array(n);
  for (let i = 0; i < n; i++) {
    let val = 0;
    for (let j = 0; j < n; j++) {
      const b = parseInt(toks[ptr++], 10);
      if (i !== j) val |= b;
    }
    a[i] = val;
  }
  console.log(a.join(' '));
}

solve();
