const fs = require('fs');

function solve() {
  const raw = fs.readFileSync(0, 'utf-8');
  let ptr = 0;
  const len = raw.length;
  const readInt = () => {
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

  const t = readInt();
  const out = [];

  for (let tc = 0; tc < t; tc++) {
    const n = readInt();
    const endAt = new Int32Array(2 * n + 1);
    for (let i = 0; i < n; i++) {
      const l = readInt();
      const r = readInt();
      endAt[l] = r;
    }

    const tails = new Int32Array(n);
    let sz = 0;
    for (let x = 1; x <= 2 * n; x++) {
      const r = endAt[x];
      if (r === 0) continue;
      let lo = 0;
      let hi = sz;
      while (lo < hi) {
        const mid = (lo + hi) >> 1;
        if (tails[mid] < r) lo = mid + 1;
        else hi = mid;
      }
      tails[lo] = r;
      if (lo === sz) sz++;
    }
    out.push(sz);
  }

  console.log(out.join('\n'));
}

solve();
