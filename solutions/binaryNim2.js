const fs = require('fs');
const toks = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

function solve() {
  if (!toks[0]) return;
  const T = parseInt(toks[ptr++], 10);
  const out = [];
  for (let t = 0; t < T; t++) {
    const n = parseInt(toks[ptr++], 10);
    const starter = toks[ptr++];
    let bal = 0;
    for (let i = 0; i < n; i++) {
      const b = toks[ptr++];
      if (b[0] === '0') bal++; else bal--;
      if (b[b.length - 1] === '0') bal++; else bal--;
    }
    if (bal < 0) out.push('Dee');
    else if (bal > 0) out.push('Dum');
    else out.push(starter);
  }
  console.log(out.join('\n'));
}

solve();
