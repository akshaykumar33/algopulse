const fs = require('fs');
const toks = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

function solve() {
  if (!toks[0]) return;
  const n = parseInt(toks[ptr++], 10);
  const a = [];
  for (let i = 0; i < n; i++) a.push(parseInt(toks[ptr++], 10));
  while (a.length > 0) {
    for (let i = 0; i + 1 < a.length; i++) {
      if (Math.abs(a[i] - a[i + 1]) >= 2) {
        console.log('NO');
        return;
      }
    }
    let mxIdx = 0;
    for (let i = 1; i < a.length; i++) {
      if (a[i] > a[mxIdx]) mxIdx = i;
    }
    a.splice(mxIdx, 1);
  }
  console.log('YES');
}

solve();
