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
    const a = new Float64Array(n);
    for (let i = 0; i < n; i++) a[i] = parseInt(tokens[ptr++], 10);
    const numY = n * a[0] - a[n - 1];
    const den = n * n - 1;
    if (numY < 0 || numY % den !== 0) {
      out.push('NO');
      continue;
    }
    const y = numY / den;
    const x = a[0] - n * y;
    if (x < 0 || Math.floor(x) !== x) {
      out.push('NO');
      continue;
    }
    let ok = true;
    for (let i = 0; i < n; i++) {
      if (x * (i + 1) + y * (n - i) !== a[i]) { ok = false; break; }
    }
    out.push(ok ? 'YES' : 'NO');
  }
  console.log(out.join('\n'));
}
solve();

