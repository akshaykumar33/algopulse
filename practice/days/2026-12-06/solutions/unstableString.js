const fs = require('fs');
const toks = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

function solve() {
  if (!toks[0]) return;
  const T = parseInt(toks[ptr++], 10);
  const out = [];
  for (let t = 0; t < T; t++) {
    const s = toks[ptr++];
    let len0 = 0;
    let len1 = 0;
    let ans = 0;
    for (let i = 0; i < s.length; i++) {
      const c = s[i];
      if (c === '0') {
        len0 = len1 + 1;
        len1 = 0;
      } else if (c === '1') {
        len1 = len0 + 1;
        len0 = 0;
      } else {
        const n0 = len1 + 1;
        const n1 = len0 + 1;
        len0 = n0;
        len1 = n1;
      }
      ans += len0 > len1 ? len0 : len1;
    }
    out.push(ans);
  }
  console.log(out.join('\n'));
}

solve();
