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
  const MAX = 1000050;
  const cnt = new Int32Array(MAX);
  for (let i = 0; i < n; i++) cnt[nextInt()]++;
  let ans = 0;
  for (let i = 0; i < MAX - 1; i++) {
    cnt[i + 1] += cnt[i] >> 1;
    ans += cnt[i] & 1;
  }
  console.log(ans);
}
solve();
