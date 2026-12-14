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
    const k = readInt();
    const kMin = (n * (n - 1)) >> 1;
    const kMax = Math.floor((n * (n - 1) * (n - 2)) / 6) + (n - 1);
    if (k < kMin || k > kMax) {
      out.push(-1);
      continue;
    }

    const e = new Int32Array(n - 1);
    for (let i = 0; i < n - 1; i++) e[i] = i + 1;
    let rem = k - kMin;
    for (let i = n - 2; i >= 0; i--) {
      const ub = ((i * (i + 1)) >> 1) + 1;
      const cap = i === n - 2 ? ub : Math.min(ub, e[i + 1] - 1);
      const add = Math.min(rem, cap - e[i]);
      e[i] += add;
      rem -= add;
    }

    const m = (n * (n - 1)) >> 1;
    const used = new Uint8Array(m + 1);
    for (let i = 0; i < n - 1; i++) used[e[i]] = 1;

    const w = Array.from({ length: n }, () => new Int32Array(n));
    for (let i = 1; i < n; i++) {
      w[0][i] = e[i - 1];
      w[i][0] = e[i - 1];
    }

    let cur = 1;
    for (let v = 2; v < n; v++) {
      for (let u = 1; u < v; u++) {
        while (used[cur]) cur++;
        w[u][v] = cur;
        w[v][u] = cur;
        cur++;
      }
    }

    for (let i = 0; i < n; i++) {
      out.push(w[i].join(' '));
    }
  }

  console.log(out.join('\n'));
}

solve();
