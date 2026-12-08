const fs = require('fs');
const toks = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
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
  if (!toks[0]) return;
  const T = parseInt(toks[ptr++], 10);
  const out = [];
  for (let t = 0; t < T; t++) {
    const n = parseInt(toks[ptr++], 10);
    const a = new Int32Array(n);
    for (let i = 0; i < n; i++) a[i] = parseInt(toks[ptr++], 10);
    let bad = -1;
    let prevG = gcd(a[0], a[1]);
    for (let i = 1; i + 1 < n; i++) {
      const g = gcd(a[i], a[i + 1]);
      if (g < prevG) {
        bad = i - 1;
        break;
      }
      prevG = g;
    }
    if (bad === -1) {
      out.push('YES');
      continue;
    }
    const okWithout = (skip) => {
      if (skip < 0 || skip >= n) return false;
      let prev = -1;
      let lastVal = -1;
      for (let i = 0; i < n; i++) {
        if (i === skip) continue;
        if (lastVal !== -1) {
          const g = gcd(lastVal, a[i]);
          if (g < prev) return false;
          prev = g;
        }
        lastVal = a[i];
      }
      return true;
    };
    out.push(okWithout(bad) || okWithout(bad + 1) || okWithout(bad + 2) ? 'YES' : 'NO');
  }
  console.log(out.join('\n'));
}

solve();
