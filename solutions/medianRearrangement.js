const fs = require('fs');

function solve() {
  const raw = fs.readFileSync(0, 'utf-8');
  let ptr = 0;
  const len = raw.length;
  const readNum = () => {
    while (ptr < len && raw.charCodeAt(ptr) <= 32) ptr++;
    if (ptr >= len) return 0;
    let res = 0;
    while (ptr < len) {
      const c = raw.charCodeAt(ptr);
      if (c <= 32) break;
      res = res * 10 + (c - 48);
      ptr++;
    }
    return res;
  };

  while (ptr < len && raw.charCodeAt(ptr) <= 32) ptr++;
  if (ptr >= len) return;

  const t = readNum();
  const out = [];

  for (let tc = 0; tc < t; tc++) {
    const n = readNum();
    const k = readNum();
    const nn = n * n;
    const b = new Int32Array(nn);
    for (let i = 0; i < nn; i++) b[i] = readNum();
    b.sort();

    const p = n >> 1;
    const check = (L) => {
      let sum = 0;
      for (let i = 0; i < n; i++) {
        const a = L + i;
        const c = (i + 1) * (p + 1) - 1;
        sum += b[a > c ? a : c];
      }
      return sum <= k;
    };

    if (!check(0)) {
      out.push(-1);
      continue;
    }

    let lo = 0;
    let hi = n * p;
    while (lo < hi) {
      const mid = (lo + hi + 1) >> 1;
      if (check(mid)) lo = mid;
      else hi = mid - 1;
    }
    out.push(b[lo]);
  }

  console.log(out.join('\n'));
}

solve();
