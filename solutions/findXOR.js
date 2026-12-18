'use strict';
const fs = require('fs');
function readIntSync() {
  const b = Buffer.alloc(1);
  let s = '';
  while (true) {
    let n = 0;
    try { n = fs.readSync(0, b, 0, 1, null); } catch (e) { break; }
    if (n === 0) break;
    const ch = String.fromCharCode(b[0]);
    if (ch <= ' ') { if (s.length > 0) break; }
    else s += ch;
  }
  return s.length ? parseInt(s, 10) : 0;
}
const T = readIntSync();
for (let tc = 0; tc < T; tc++) {
  const n = readIntSync();
  fs.writeSync(1, '1 ' + (1 << 20) + '\n');
  const s20 = readIntSync();
  const sum = s20 - n * (1 << 20);
  let ans = sum & 1;
  for (let b = 1; b < 20; b++) {
    const k = 1 << b;
    fs.writeSync(1, '1 ' + k + '\n');
    const sb = readIntSync();
    const diff = (sum + n * k - sb) / (2 * k);
    if (diff & 1) ans |= k;
  }
  fs.writeSync(1, '2 ' + ans + '\n');
  readIntSync();
}

