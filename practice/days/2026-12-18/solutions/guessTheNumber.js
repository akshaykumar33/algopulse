'use strict';
const fs = require('fs');
function readIntSync() {
  const b = Buffer.alloc(1);
  let s = '';
  while (true) {
    let n = 0;
    try { n = fs.readSync(0, b, 0, 1, null); } catch (e) { if (e.code === 'EAGAIN') continue; break; }
    if (n === 0) break;
    const ch = String.fromCharCode(b[0]);
    if (ch <= ' ') { if (s.length > 0) break; }
    else s += ch;
  }
  return s.length ? parseInt(s, 10) : 0;
}
const T = readIntSync();
for (let tc = 0; tc < T; tc++) {
  for (let i = 1; i <= 1000; i++) {
    fs.writeSync(1, (i * i) + '\n');
    const res = readIntSync();
    if (res === 1 || res === -1) break;
  }
}

