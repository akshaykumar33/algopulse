const fs = require('fs');
const toks = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

function solve() {
  if (!toks[0]) return;
  const T = parseInt(toks[ptr++], 10);
  const out = [];
  for (let tc = 0; tc < T; tc++) {
    const n = parseInt(toks[ptr++], 10);
    const k = parseInt(toks[ptr++], 10);
    const a = new Int32Array(n);
    const d = new Int32Array(n).fill(1e9);
    let initSum = 0;
    let hasPos = false;
    for (let i = 0; i < n; i++) {
      a[i] = parseInt(toks[ptr++], 10);
      initSum += a[i];
      if (a[i] > 0) {
        d[i] = 0;
        hasPos = true;
      }
    }
    if (!hasPos || k === 0) {
      out.push(initSum);
      continue;
    }
    for (let pass = 0; pass < 2; pass++) {
      for (let i = 0; i < n; i++) {
        const prev = d[(i - 1 + n) % n] + 1;
        if (prev < d[i]) d[i] = prev;
      }
      for (let i = n - 1; i >= 0; i--) {
        const nxt = d[(i + 1) % n] + 1;
        if (nxt < d[i]) d[i] = nxt;
      }
    }
    let ans = BigInt(initSum);
    for (let i = 0; i < n; i++) {
      if (k > d[i]) ans += 2n * BigInt(k - d[i]);
    }
    out.push(ans.toString());
  }
  console.log(out.join('\n'));
}

solve();
