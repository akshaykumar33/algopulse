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
function ask(x, y) {
  fs.writeSync(1, 'Q ' + x + ' ' + y + '\n');
  return readIntSync();
}
const T = readIntSync();
const M = 1000000000;
for (let tc = 0; tc < T; tc++) {
  const d00 = ask(0, 0);
  const dM0 = ask(M, 0);
  const d0M = ask(0, M);
  const mx = Math.floor((d00 - dM0 + M) / 2);
  const yl = ask(mx, 0);
  const xl = d00 - yl;
  const xu = M - dM0 + yl;
  const yu = M - d0M + xl;
  fs.writeSync(1, 'A ' + xl + ' ' + yl + ' ' + xu + ' ' + yu + '\n');
  readIntSync();
}

