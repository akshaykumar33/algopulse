const fs = require('fs');

function solve() {
  const tokens = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
  if (!tokens[0]) return;
  let ptr = 0;
  const t = parseInt(tokens[ptr++], 10);
  const out = [];

  for (let tc = 0; tc < t; tc++) {
    const n = parseInt(tokens[ptr++], 10);
    const c = new Int32Array(n);
    for (let i = 0; i < n; i++) {
      c[i] = parseInt(tokens[ptr++], 10) + i + 1;
    }
    c.sort();
    const res = new Int32Array(n);
    let prev = 2147483647;
    let idx = 0;
    for (let i = n - 1; i >= 0; i--) {
      const val = c[i] < prev - 1 ? c[i] : prev - 1;
      res[idx++] = val;
      prev = val;
    }
    out.push(res.join(' '));
  }

  console.log(out.join('\n'));
}

solve();
