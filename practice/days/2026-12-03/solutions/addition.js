const fs = require('fs');
const toks = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

function solve() {
  if (!toks[0]) return;
  const T = parseInt(toks[ptr++], 10);
  const out = [];
  for (let tc = 0; tc < T; tc++) {
    const a = toks[ptr++];
    const b = toks[ptr++];
    let hasOneB = false;
    for (let i = 0; i < b.length; i++) {
      if (b[i] === '1') {
        hasOneB = true;
        break;
      }
    }
    if (!hasOneB) {
      out.push('0');
      continue;
    }
    const len = a.length > b.length ? a.length : b.length;
    let cur = 0;
    let mx = 0;
    for (let k = 0; k < len; k++) {
      const ca = k < a.length && a[a.length - 1 - k] === '1' ? 1 : 0;
      const cb = k < b.length && b[b.length - 1 - k] === '1' ? 1 : 0;
      if (ca === 1 && cb === 1) {
        cur = 1;
      } else if (ca + cb === 1) {
        if (cur > 0) cur++;
      } else {
        cur = 0;
      }
      if (cur > mx) mx = cur;
    }
    out.push(1 + mx);
  }
  console.log(out.join('\n'));
}

solve();
