'use strict';
const fs = require('fs');
function solve() {
  const tokens = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
  let ptr = 0;
  if (ptr >= tokens.length || tokens[0] === '') return;
  const t = parseInt(tokens[ptr++], 10);
  const out = [];
  for (let tc = 0; tc < t; tc++) {
    const n = parseInt(tokens[ptr++], 10);
    let a = new Array(n);
    let ans = 0n;
    for (let i = 0; i < n; i++) {
      a[i] = BigInt(tokens[ptr++]);
      ans += a[i];
    }
    while (a.length > 1) {
      const b = new Array(a.length - 1);
      let s = 0n;
      for (let i = 0; i < b.length; i++) {
        b[i] = a[i + 1] - a[i];
        s += b[i];
      }
      if (s < 0n) s = -s;
      if (s > ans) ans = s;
      a = b;
    }
    out.push(ans.toString());
  }
  console.log(out.join('\n'));
}
solve();

