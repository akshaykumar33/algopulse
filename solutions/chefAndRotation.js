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
    const ord = new Int32Array(n);
    for (let i = 0; i < n; i++) {
      a[i] = parseInt(toks[ptr++], 10);
      ord[i] = i;
    }
    ord.sort((u, v) => (a[u] !== a[v] ? a[u] - a[v] : u - v));
    let m = 1;
    let curPos = -1;
    let i = 0;
    while (i < n) {
      const val = a[ord[i]];
      let j = i;
      while (j < n && a[ord[j]] === val) j++;
      let lo = i;
      let hi = j - 1;
      let found = -1;
      while (lo <= hi) {
        const mid = (lo + hi) >> 1;
        if (ord[mid] > curPos) {
          found = ord[mid];
          hi = mid - 1;
        } else {
          lo = mid + 1;
        }
      }
      if (found !== -1) {
        curPos = found;
      } else {
        m++;
        curPos = ord[i];
      }
      i = j;
    }
    out.push(m);
  }
  console.log(out.join('\n'));
}

solve();
