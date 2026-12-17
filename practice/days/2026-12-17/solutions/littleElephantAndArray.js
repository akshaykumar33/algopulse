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
  const m = nextInt();
  const a = new Int32Array(n);
  const totalCnt = new Int32Array(n + 1);
  for (let i = 0; i < n; i++) {
    const x = nextInt();
    a[i] = x <= n ? x : 0;
    if (a[i] > 0) totalCnt[a[i]]++;
  }
  const cands = [];
  for (let v = 1; v <= n; v++) {
    if (totalCnt[v] >= v) cands.push(v);
  }
  const ql = new Int32Array(m);
  const qr = new Int32Array(m);
  for (let i = 0; i < m; i++) { ql[i] = nextInt() - 1; qr[i] = nextInt() - 1; }
  const ans = new Int32Array(m);
  const pref = new Int32Array(n + 1);
  for (let ci = 0; ci < cands.length; ci++) {
    const v = cands[ci];
    for (let i = 0; i < n; i++) pref[i + 1] = pref[i] + (a[i] === v ? 1 : 0);
    for (let i = 0; i < m; i++) {
      if (pref[qr[i] + 1] - pref[ql[i]] === v) ans[i]++;
    }
  }
  console.log(ans.join('\n'));
}
solve();
