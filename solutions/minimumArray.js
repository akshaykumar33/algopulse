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
  for (let i = 0; i < n; i++) a[i] = nextInt();
  const cnt = new Int32Array(n);
  for (let i = 0; i < n; i++) cnt[nextInt()]++;
  const nxt = new Int32Array(n);
  for (let i = 0; i < n; i++) nxt[i] = (i + 1) % n;
  function find(x) {
    let r = x;
    while (cnt[r] === 0) r = nxt[r];
    let cur = x;
    while (cur !== r) {
      const nx = nxt[cur];
      nxt[cur] = r;
      cur = nx;
    }
    return r;
  }
  const c = new Array(n);
  for (let i = 0; i < n; i++) {
    const want = (n - a[i]) % n;
    const bVal = find(want);
    c[i] = (a[i] + bVal) % n;
    cnt[bVal]--;
    if (cnt[bVal] === 0) nxt[bVal] = (bVal + 1) % n;
  }
  console.log(c.join(' '));
}
solve();
