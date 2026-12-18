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
fs.writeSync(1, '1\n3 1 2 2\n3 3 4 4\n');
const d = readIntSync();
let ans = 5;
if (d === 1) ans = 1;
else if (d === 2) ans = 2;
else if (d === -1) ans = 3;
else if (d === -2) ans = 4;
fs.writeSync(1, '2\n' + ans + '\n');

