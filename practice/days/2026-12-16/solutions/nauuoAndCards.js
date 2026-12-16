'use strict';

const fs = require('fs');

function solve() {
  const buf = fs.readFileSync(0);
  let pos = 0;
  const len = buf.length;
  function nextInt() {
    while (pos < len && buf[pos] <= 32) pos++;
    let v = 0;
    while (pos < len && buf[pos] > 32) v = v * 10 + (buf[pos++] - 48);
    return v;
  }
  while (pos < len && buf[pos] <= 32) pos++;
  if (pos >= len) return;
  const n = nextInt();
  const a = new Int32Array(n);
  const b = new Int32Array(n);
  const p = new Int32Array(n + 1);
  for (let i = 0; i < n; i++) {
    a[i] = nextInt();
    if (a[i] > 0) p[a[i]] = 0;
  }
  for (let i = 0; i < n; i++) {
    b[i] = nextInt();
    if (b[i] > 0) p[b[i]] = i + 1;
  }
  if (p[1] > 0) {
    let ok = true;
    const idx1 = p[1] - 1;
    for (let i = idx1; i < n; i++) {
      if (b[i] !== i - idx1 + 1) { ok = false; break; }
    }
    if (ok) {
      const startVal = n - idx1 + 1;
      for (let v = startVal; v <= n; v++) {
        if (p[v] > v - startVal) { ok = false; break; }
      }
      if (ok) {
        console.log(idx1);
        return;
      }
    }
  }
  let extra = 0;
  for (let v = 1; v <= n; v++) {
    const need = p[v] - v + 1;
    if (need > extra) extra = need;
  }
  console.log(n + extra);
}

solve();
