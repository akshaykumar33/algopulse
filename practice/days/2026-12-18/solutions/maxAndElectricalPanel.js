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
const N = readIntSync();
const C = readIntSync();
const step = Math.max(1, Math.floor(Math.sqrt(N)));
let lo = 1, hi = N;
let cur = step;
while (cur <= N) {
  fs.writeSync(1, '1 ' + cur + '\n');
  const r = readIntSync();
  if (r === 1) {
    fs.writeSync(1, '2\n');
    hi = cur;
    break;
  }
  lo = cur + 1;
  cur += step;
}
for (let x = lo; x <= hi; x++) {
  fs.writeSync(1, '1 ' + x + '\n');
  const r = readIntSync();
  if (r === 1) {
    fs.writeSync(1, '2\n');
    fs.writeSync(1, '3 ' + x + '\n');
    break;
  }
  if (x === hi) {
    fs.writeSync(1, '3 ' + hi + '\n');
    break;
  }
}

