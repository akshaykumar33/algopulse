const fs = require('fs');
const raw = fs.readFileSync(0, 'utf-8').trim();
const tokens = raw ? raw.split(/\s+/) : [];
let ptr = 0;

function gcd(a, b) {
  while (b !== 0) {
    const t = a % b;
    a = b;
    b = t;
  }
  return a;
}

function solve() {
  if (ptr >= tokens.length) return;
  const t = parseInt(tokens[ptr++], 10);
  const out = [];
  for (let tc = 0; tc < t; tc++) {
    const n = parseInt(tokens[ptr++], 10);
    const half = n >> 1;
    const a = new Array(n);
    for (let i = 0; i < n; i++) a[i] = i + 1;
    let g = 0;
    let v = half + 1;
    while (v <= n) {
      const rem = n - v + 1;
      const take = rem === 3 ? 3 : (rem < 2 ? rem : 2);
      let cur = 1;
      for (let j = 0; j < take; j++) {
        const bv = v + j;
        cur = (cur / gcd(cur, bv)) * bv;
      }
      a[g++] = cur;
      v += take;
    }
    out.push(a.join(' '));
  }
  console.log(out.join('\n'));
}

solve();
