const fs = require('fs');
const toks = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

function solve() {
  if (!toks[0]) return;
  const T = parseInt(toks[ptr++], 10);
  const out = [];
  for (let t = 0; t < T; t++) {
    const l = BigInt(toks[ptr++]);
    const r = BigInt(toks[ptr++]);
    const g = BigInt(toks[ptr++]);
    const cnt = r / g - (l - 1n) / g;
    if (cnt >= 2n) out.push(cnt.toString());
    else if (cnt === 1n && l <= g && g <= r) out.push('1');
    else out.push('0');
  }
  console.log(out.join('\n'));
}

solve();
