const fs = require('fs');
const toks = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

function solve() {
  if (!toks[0]) return;
  const T = parseInt(toks[ptr++], 10);
  const out = [];
  for (let tc = 0; tc < T; tc++) {
    const n = parseInt(toks[ptr++], 10);
    const m = parseInt(toks[ptr++], 10);
    if (m === n - 1) {
      for (let i = 1; i < n; i++) out.push(i + ' ' + (i + 1));
      continue;
    }
    let s = 3;
    while (s * (s - 1) / 2 < m - (n - s)) s++;
    const k = n - s + 1;
    for (let i = 1; i < k; i++) out.push(i + ' ' + (i + 1));
    let rem = m - (k - 1);
    for (let i = k; i < n; i++) {
      out.push(i + ' ' + (i + 1));
      rem--;
    }
    out.push(n + ' ' + k);
    rem--;
    for (let u = k; u <= n && rem > 0; u++) {
      for (let v = u + 2; v <= n && rem > 0; v++) {
        if (u === k && v === n) continue;
        out.push(u + ' ' + v);
        rem--;
      }
    }
  }
  console.log(out.join('\n'));
}

solve();
