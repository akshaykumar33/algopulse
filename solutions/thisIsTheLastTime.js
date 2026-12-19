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
  const t = nextInt();
  const out = [];
  for (let tc = 0; tc < t; tc++) {
    const n = nextInt(), k = nextInt();
    const arr = new Array(n);
    for (let i = 0; i < n; i++) arr[i] = [nextInt(), nextInt(), nextInt()];
    arr.sort((a, b) => a[0] - b[0]);
    let cur = k;
    for (let i = 0; i < n; i++) {
      if (arr[i][0] <= cur && cur <= arr[i][1] && arr[i][2] > cur) {
        cur = arr[i][2];
      }
    }
    out.push(cur);
  }
  console.log(out.join('\n'));
}
solve();

