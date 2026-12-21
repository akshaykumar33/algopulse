'use strict';

const fs = require('fs');
const data = fs.readFileSync(0, 'utf8');
let pos = 0;
const len = data.length;

function readInt() {
  while (pos < len && data.charCodeAt(pos) <= 32) pos++;
  let res = 0;
  while (pos < len) {
    const c = data.charCodeAt(pos);
    if (c < 48 || c > 57) break;
    res = res * 10 + (c - 48);
    pos++;
  }
  return res;
}

const out = [];
const T = readInt();
for (let tc = 0; tc < T; tc++) {
  const n = readInt();
  const a = new Int32Array(n);
  for (let i = 0; i < n; i++) a[i] = readInt();

  let ans = 0;
  for (let c0 = 0; c0 <= 1; c0++) {
    let cur = c0;
    let ok = true;
    let sumRight = 0;
    for (let i = 0; i + 1 < n; i++) {
      const nxt = a[i + 1] - a[i] + 1 - cur;
      if (nxt !== 0 && nxt !== 1) {
        ok = false;
        break;
      }
      cur = nxt;
      if (cur === 0) sumRight++;
    }
    if (ok && 1 + sumRight === a[0]) ans++;
  }
  out.push(ans);
}
process.stdout.write(out.join('\n') + '\n');
