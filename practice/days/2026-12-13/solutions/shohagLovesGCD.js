const fs = require('fs');

function solve() {
  const tokens = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
  if (!tokens.length || !tokens[0]) return;
  const MAXN = 100000;
  const omega = new Uint8Array(MAXN + 1);
  for (let i = 1; i <= MAXN; i++) {
    const v = omega[i] + 1;
    for (let j = i + i; j <= MAXN; j += i) {
      if (v > omega[j]) omega[j] = v;
    }
  }

  let ptr = 0;
  const t = parseInt(tokens[ptr++], 10);
  const out = [];
  for (let tc = 0; tc < t; tc++) {
    const n = parseInt(tokens[ptr++], 10);
    const m = parseInt(tokens[ptr++], 10);
    const s = new Int32Array(m);
    for (let i = 0; i < m; i++) {
      s[i] = parseInt(tokens[ptr++], 10);
    }
    let p = 1;
    let maxO = 0;
    while (p * 2 <= n) {
      p *= 2;
      maxO++;
    }
    if (maxO >= m) {
      out.push('-1');
      continue;
    }
    const res = new Array(n);
    for (let i = 1; i <= n; i++) {
      res[i - 1] = s[m - 1 - omega[i]];
    }
    out.push(res.join(' '));
  }
  console.log(out.join('\n'));
}

solve();
