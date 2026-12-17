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
  const a = new Int32Array(n + 1);
  let root = -1;
  for (let i = 1; i <= n; i++) {
    a[i] = nextInt();
    if (a[i] === i && root === -1) root = i;
  }
  const vis = new Int32Array(n + 1);
  let changes = 0;
  for (let i = 1; i <= n; i++) {
    if (vis[i] !== 0) continue;
    let cur = i;
    while (vis[cur] === 0) {
      vis[cur] = i;
      cur = a[cur];
    }
    if (vis[cur] === i) {
      if (root === -1) root = cur;
      if (a[cur] !== root) {
        a[cur] = root;
        changes++;
      }
    }
  }
  const out = new Array(n);
  for (let i = 1; i <= n; i++) out[i - 1] = a[i];
  console.log(changes + '\n' + out.join(' '));
}
solve();
