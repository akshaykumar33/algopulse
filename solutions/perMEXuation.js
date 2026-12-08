const fs = require('fs');
const toks = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

function solve() {
  if (!toks[0]) return;
  const T = parseInt(toks[ptr++], 10);
  const out = [];
  for (let tc = 0; tc < T; tc++) {
    const n = parseInt(toks[ptr++], 10);
    const a = toks[ptr++];
    if (a[0] !== '1' || a[1] !== '1' || a[n] !== '1') {
      out.push('No');
      continue;
    }
    const p = new Int32Array(n);
    for (let i = 0; i < n; i++) p[i] = i;
    for (let k = 2; k < n; k++) {
      if (a[k] === '0') {
        const tmp = p[k];
        p[k] = p[k - 1];
        p[k - 1] = tmp;
      }
    }
    out.push('Yes');
    out.push(p.join(' '));
  }
  console.log(out.join('\n'));
}

solve();
