const fs = require('fs');
const toks = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

function solve() {
  if (!toks[0]) return;
  const T = parseInt(toks[ptr++], 10);
  const out = [];
  for (let tc = 0; tc < T; tc++) {
    const n = parseInt(toks[ptr++], 10);
    let sum = 0;
    let mn = 1e9;
    let mnIdx = 1;
    for (let i = 1; i <= n; i++) {
      const v = parseInt(toks[ptr++], 10);
      sum += v;
      if (v < mn) {
        mn = v;
        mnIdx = i;
      }
    }
    if ((sum & (sum - 1)) === 0) {
      out.push('0');
    } else {
      let p = 1;
      while (p < sum) p <<= 1;
      const x = (p - sum) / mn + 1;
      out.push('1');
      out.push('1 ' + x);
      out.push('' + mnIdx);
    }
  }
  console.log(out.join('\n'));
}

solve();
