const fs = require('fs');

function solve() {
  const tokens = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
  if (!tokens[0]) return;
  let ptr = 0;
  const t = parseInt(tokens[ptr++], 10);
  const out = [];

  for (let tc = 0; tc < t; tc++) {
    const n = parseInt(tokens[ptr++], 10);
    const a = new Int32Array(n);
    for (let i = 0; i < n; i++) a[i] = parseInt(tokens[ptr++], 10);

    const m = parseInt(tokens[ptr++], 10);
    const best = new Int32Array(n + 2);
    for (let i = 0; i < m; i++) {
      const p = parseInt(tokens[ptr++], 10);
      const s = parseInt(tokens[ptr++], 10);
      if (p > best[s]) best[s] = p;
    }

    for (let len = n; len >= 1; len--) {
      if (best[len + 1] > best[len]) best[len] = best[len + 1];
    }

    let idx = 0;
    let days = 0;
    let ok = true;
    while (idx < n) {
      let curMax = a[idx];
      if (curMax > best[1]) {
        ok = false;
        break;
      }
      let len = 1;
      while (idx + len < n) {
        const nextMax = a[idx + len] > curMax ? a[idx + len] : curMax;
        if (nextMax > best[len + 1]) break;
        curMax = nextMax;
        len++;
      }
      days++;
      idx += len;
    }

    out.push(ok ? days : -1);
  }

  console.log(out.join('\n'));
}

solve();
