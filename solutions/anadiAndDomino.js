const fs = require('fs');
const raw = fs.readFileSync(0, 'utf-8').trim();
const tokens = raw ? raw.split(/\s+/) : [];
let ptr = 0;

function solve() {
  if (ptr >= tokens.length) return;
  const n = parseInt(tokens[ptr++], 10);
  const m = parseInt(tokens[ptr++], 10);
  const u = new Int32Array(m);
  const v = new Int32Array(m);
  for (let i = 0; i < m; i++) {
    u[i] = parseInt(tokens[ptr++], 10) - 1;
    v[i] = parseInt(tokens[ptr++], 10) - 1;
  }
  if (n <= 6) {
    console.log(m);
    return;
  }
  const c = new Int32Array(n);
  let best = 0;
  function dfs(idx) {
    if (idx === n) {
      let mask = 0;
      for (let i = 0; i < m; i++) {
        let a = c[u[i]];
        let b = c[v[i]];
        if (a > b) {
          const t = a;
          a = b;
          b = t;
        }
        mask |= 1 << (((b * (b + 1)) >> 1) + a);
      }
      let cnt = 0;
      while (mask) {
        mask &= mask - 1;
        cnt++;
      }
      if (cnt > best) best = cnt;
      return;
    }
    for (let val = 0; val < 6; val++) {
      c[idx] = val;
      dfs(idx + 1);
    }
  }
  c[0] = 0;
  dfs(1);
  console.log(best);
}

solve();
