'use strict';
const fs = require('fs');

function solve() {
  const buf = fs.readFileSync(0, 'utf8');
  const len = buf.length;
  let idx = 0;
  function nextInt() {
    while (idx < len && buf.charCodeAt(idx) <= 32) idx++;
    if (idx >= len) return -1;
    let res = 0;
    while (idx < len && buf.charCodeAt(idx) > 32) {
      res = res * 10 + (buf.charCodeAt(idx) - 48);
      idx++;
    }
    return res;
  }
  const t = nextInt();
  if (t < 0) return;
  const out = [];
  for (let tc = 0; tc < t; tc++) {
    const n = nextInt();
    const m = nextInt();
    const packed = new Float64Array(n);
    for (let i = 0; i < n; i++) {
      packed[i] = nextInt() * 262144 + i;
    }
    packed.sort();
    const val = new Int32Array(n + 2);
    const rank = new Int32Array(n);
    val[0] = 0;
    for (let i = 0; i < n; i++) {
      const p = packed[i];
      const v = Math.floor(p / 262144);
      const orig = p - v * 262144;
      val[i + 1] = v;
      rank[orig] = i + 1;
    }
    val[n + 1] = m;
    const prev = new Int32Array(n + 2);
    const next = new Int32Array(n + 2);
    let cur = 0;
    for (let i = 0; i <= n + 1; i++) {
      prev[i] = i - 1;
      next[i] = i + 1;
      if (i <= n) {
        const d = val[i + 1] - val[i];
        if (d > cur) cur = d;
      }
    }
    const ans = new Int32Array(n);
    for (let i = n - 1; i >= 0; i--) {
      ans[i] = cur;
      const u = rank[i];
      const l = prev[u];
      const r = next[u];
      next[l] = r;
      prev[r] = l;
      const d = val[r] - val[l];
      if (d > cur) cur = d;
    }
    out.push(ans.join(' '));
  }
  process.stdout.write(out.join('\n') + '\n');
}

solve();
