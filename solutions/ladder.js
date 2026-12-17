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
  for (let i = 0; i < n; i++) a[i] = nextInt();
  const inc = new Int32Array(n);
  const dec = new Int32Array(n);
  inc[n - 1] = n - 1;
  dec[0] = 0;
  for (let i = n - 2; i >= 0; i--) inc[i] = a[i] <= a[i + 1] ? inc[i + 1] : i;
  for (let i = 1; i < n; i++) dec[i] = a[i - 1] >= a[i] ? dec[i - 1] : i;
  const out = new Array(m);
  for (let i = 0; i < m; i++) {
    const l = nextInt() - 1;
    const r = nextInt() - 1;
    out[i] = inc[l] >= dec[r] ? 'Yes' : 'No';
  }
  console.log(out.join('\n'));
}
solve();
