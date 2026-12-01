const fs = require('fs');
const tokens = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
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
  if (!tokens[0]) return;
  const T = parseInt(tokens[ptr++], 10);
  const out = [];
  for (let tc = 0; tc < T; tc++) {
    const n = parseInt(tokens[ptr++], 10);
    const mp = new Map();
    let ans = 0;
    for (let i = 0; i < n; i++) {
      let a = parseInt(tokens[ptr++], 10);
      let b = parseInt(tokens[ptr++], 10);
      let c = parseInt(tokens[ptr++], 10);
      const g1 = gcd(Math.abs(a), Math.abs(b));
      a /= g1;
      b /= g1;
      if (a < 0 || (a === 0 && b < 0)) {
        a = -a;
        b = -b;
        c = -c;
      }
      const g2 = gcd(Math.abs(c), g1);
      const cn = c / g2;
      const dn = g1 / g2;
      const key = a + ',' + b;
      const off = cn + ',' + dn;
      let st = mp.get(key);
      if (!st) {
        st = new Set();
        mp.set(key, st);
      }
      st.add(off);
      if (st.size > ans) ans = st.size;
    }
    out.push(ans);
  }
  console.log(out.join('\n'));
}

solve();
