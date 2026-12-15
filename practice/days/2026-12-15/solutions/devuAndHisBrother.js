'use strict';

const fs = require('fs');

function solve() {
  const buf = fs.readFileSync(0);
  let pos = 0;
  const len = buf.length;
  function nextInt() {
    while (pos < len && buf[pos] <= 32) pos++;
    let v = 0;
    while (pos < len && buf[pos] > 32) {
      v = v * 10 + (buf[pos++] - 48);
    }
    return v;
  }
  while (pos < len && buf[pos] <= 32) pos++;
  if (pos >= len) return;
  const n = nextInt();
  const m = nextInt();
  const a = new Int32Array(n);
  const b = new Int32Array(m);
  for (let i = 0; i < n; i++) a[i] = nextInt();
  for (let i = 0; i < m; i++) b[i] = nextInt();
  a.sort();
  b.sort();
  let ans = 0;
  const k = n < m ? n : m;
  for (let i = 0; i < k; i++) {
    const av = a[i];
    const bv = b[m - 1 - i];
    if (bv > av) ans += bv - av;
    else break;
  }
  console.log(ans);
}

solve();
