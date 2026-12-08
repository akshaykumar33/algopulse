const fs = require('fs');

function solve() {
  const tokens = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
  let ptr = 0;
  const n = parseInt(tokens[ptr++], 10);
  const m = parseInt(tokens[ptr++], 10);
  const names = new Array(n);
  const idx = new Map();
  for (let i = 0; i < n; i++) {
    names[i] = tokens[ptr++];
    idx.set(names[i], i);
  }
  const bad = new Int32Array(n);
  for (let i = 0; i < m; i++) {
    const u = idx.get(tokens[ptr++]);
    const v = idx.get(tokens[ptr++]);
    bad[u] |= 1 << v;
    bad[v] |= 1 << u;
  }

  const lim = 1 << n;
  const ok = new Uint8Array(lim);
  const cnt = new Uint8Array(lim);
  ok[0] = 1;
  let bestMask = 0;
  let bestCnt = 0;
  for (let mask = 1; mask < lim; mask++) {
    const lsb = mask & -mask;
    const u = 31 - Math.clz32(lsb);
    const prev = mask ^ lsb;
    if (ok[prev] && (bad[u] & prev) === 0) {
      ok[mask] = 1;
      const c = cnt[prev] + 1;
      cnt[mask] = c;
      if (c > bestCnt) {
        bestCnt = c;
        bestMask = mask;
      }
    }
  }

  const res = [];
  for (let i = 0; i < n; i++) {
    if ((bestMask >> i) & 1) res.push(names[i]);
  }
  res.sort((a, b) => (a < b ? -1 : a > b ? 1 : 0));
  console.log(bestCnt + '\n' + res.join('\n'));
}

solve();
