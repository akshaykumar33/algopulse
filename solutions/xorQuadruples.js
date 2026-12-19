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
  const T = nextInt();
  const out = [];
  for (let tc = 0; tc < T; tc++) {
    const n = nextInt();
    const a = new Int32Array(n);
    for (let i = 0; i < n; i++) a[i] = nextInt();
    const lim = Math.min(n, 45);
    let found = null;
    for (let i = 0; i < lim && !found; i++) {
      for (let j = i + 1; j < lim && !found; j++) {
        const xij = a[i] ^ a[j];
        for (let k = j + 1; k < lim && !found; k++) {
          if (xij >= a[k]) continue;
          const xjk = a[j] ^ a[k];
          if (a[i] <= xjk) continue;
          for (let l = k + 1; l < lim; l++) {
            if (xjk < a[l] && a[j] > (a[k] ^ a[l])) {
              found = (i + 1) + ' ' + (j + 1) + ' ' + (k + 1) + ' ' + (l + 1);
              break;
            }
          }
        }
      }
    }
    out.push(found || '-1');
  }
  console.log(out.join('\n'));
}
solve();

