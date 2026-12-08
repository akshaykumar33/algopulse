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
    a.sort();
    b.sort();
    let ans = 0;
    for (let sh = 0; sh < n; sh++) {
      let cur = 2e9;
      for (let i = 0; i < n; i++) {
        let j = i + sh;
        if (j >= n) j -= n;
        const d = a[i] > b[j] ? a[i] - b[j] : b[j] - a[i];
        if (d < cur) cur = d;
      }
      if (cur > ans) ans = cur;
    }
    out.push(ans);
  }
  console.log(out.join('\n'));
}

solve();
