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
    const n = nextInt();
    const a = new Int32Array(n);
    let hasZeroL = false, hasZeroR = false;
    const mid = n >> 1;
    for (let i = 0; i < n; i++) {
      a[i] = nextInt();
      if (a[i] === 0) {
        if (i < mid) hasZeroL = true;
        else hasZeroR = true;
      }
    }
    if (!hasZeroL && !hasZeroR) {
      out.push('1\n1 ' + n);
    } else if (hasZeroL && !hasZeroR) {
      out.push('2\n1 ' + mid + '\n1 ' + (n - mid + 1));
    } else if (!hasZeroL && hasZeroR) {
      out.push('2\n' + (mid + 1) + ' ' + n + '\n1 ' + (mid + 1));
    } else {
      out.push('3\n' + (mid + 1) + ' ' + n + '\n1 ' + mid + '\n1 2');
    }
  }
  console.log(out.join('\n'));
}
solve();

