const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
const t = Number(data[ptr++]);
const out = [];

for (let tc = 0; tc < t; tc++) {
  const n = BigInt(data[ptr++]);
  const seq = [];
  for (let b = 60n; b >= 0n; b--) {
    const bit = 1n << b;
    if ((n & bit) !== 0n) {
      const val = n ^ bit;
      if (val > 0n) seq.push(val.toString());
    }
  }
  seq.push(n.toString());
  out.push(String(seq.length));
  out.push(seq.join(' '));
}

console.log(out.join('\n'));
