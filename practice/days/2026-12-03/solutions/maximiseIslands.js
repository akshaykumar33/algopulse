const fs = require('fs');
const toks = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

function solve() {
  if (!toks[0]) return;
  const T = parseInt(toks[ptr++], 10);
  const out = [];
  for (let tc = 0; tc < T; tc++) {
    const n = parseInt(toks[ptr++], 10);
    const m = parseInt(toks[ptr++], 10);
    let c0 = 0, c1 = 0;
    for (let i = 0; i < n; i++) {
      const row = toks[ptr++];
      for (let j = 0; j < m; j++) {
        const star = row[j] === '*';
        const p = (i + j) & 1;
        if (p === 0) {
          if (!star) c0++;
          else c1++;
        } else {
          if (star) c0++;
          else c1++;
        }
      }
    }
    if ((n * m) & 1) out.push(c0);
    else out.push(c0 < c1 ? c0 : c1);
  }
  console.log(out.join('\n'));
}

solve();
