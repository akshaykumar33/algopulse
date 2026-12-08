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
    if (l === r) {
      out.push(l.toString());
      continue;
    }
    const x = l ^ r;
    const bitLen = BigInt(x.toString(2).length);
    const mask = (1n << bitLen) - 1n;
    out.push((r | mask).toString());
  }
  console.log(out.join('\n'));
}

solve();
