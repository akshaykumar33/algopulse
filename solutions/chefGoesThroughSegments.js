const fs = require('fs');
const raw = fs.readFileSync(0, 'utf-8').trim();
const tokens = raw ? raw.split(/\s+/) : [];
let ptr = 0;

function solve() {
  if (ptr >= tokens.length) return;
  const T = parseInt(tokens[ptr++], 10);
  const out = [];
  for (let tc = 0; tc < T; tc++) {
    const n = parseInt(tokens[ptr++], 10);
    let l = parseInt(tokens[ptr++], 10);
    let r = parseInt(tokens[ptr++], 10);
    let total = 0;
    const ops = [];
    for (let i = 1; i < n; i++) {
      const nl = parseInt(tokens[ptr++], 10);
      const nr = parseInt(tokens[ptr++], 10);
      while (l !== nl || r !== nr) {
        if (l > nl) {
          l--;
          ops.push('L-');
        } else if (l < nl && l + 1 < r) {
          l++;
          ops.push('L+');
        } else if (r < nr) {
          r++;
          ops.push('R+');
        } else {
          r--;
          ops.push('R-');
        }
        total++;
      }
    }
    out.push(String(total));
    out.push(ops.join(''));
  }
  console.log(out.join('\n'));
}

solve();
