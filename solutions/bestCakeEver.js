const fs = require('fs');
const toks = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

function solve() {
  if (!toks[0]) return;
  const T = parseInt(toks[ptr++], 10);
  const out = [];
  for (let t = 0; t < T; t++) {
    const n = parseInt(toks[ptr++], 10);
    const k = parseInt(toks[ptr++], 10);
    const ans = new Int32Array(n).fill(1);
    if (n === 1) {
      ans[0] = k;
    } else if (k === 1) {
    } else if (k === 2) {
      if ((n & 1) === 0) ans[0] = 2;
      else ans.fill(2);
    } else if (k === 3) {
      if ((n & 1) === 1) ans[0] = 3;
      else {
        ans[0] = 2;
        ans[1] = 1;
      }
    } else {
      let p = 1;
      while (p * 2 <= k) p *= 2;
      if ((n & 1) === 0) {
        ans[0] = p;
        ans[1] = p - 1;
      } else {
        ans[0] = p;
        ans[1] = p - 2;
      }
    }
    out.push(ans.join(' '));
  }
  console.log(out.join('\n'));
}

solve();
