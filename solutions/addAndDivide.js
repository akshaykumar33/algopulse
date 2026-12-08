const fs = require('fs');
const toks = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

const gcd = (a, b) => {
  while (b !== 0) {
    const t = a % b;
    a = b;
    b = t;
  }
  return a;
};

function solve() {
  if (!toks[0]) return;
  const T = parseInt(toks[ptr++], 10);
  const out = [];
  for (let tc = 0; tc < T; tc++) {
    let a = parseInt(toks[ptr++], 10);
    const b = parseInt(toks[ptr++], 10);
    let g = gcd(a, b);
    while (g > 1) {
      a = Math.floor(a / g);
      g = gcd(a, b);
    }
    out.push(a === 1 ? 'YES' : 'NO');
  }
  console.log(out.join('\n'));
}

solve();
