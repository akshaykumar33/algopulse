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

function readToken() {
  while (pos < len && data.charCodeAt(pos) <= 32) pos++;
  const start = pos;
  while (pos < len && data.charCodeAt(pos) > 32) pos++;
  return data.slice(start, pos);
}

const out = [];
const T = readInt();
for (let tc = 0; tc < T; tc++) {
  const n = readInt();
  const s = readToken();
  let ok = true;
  let i = 0;
  while (i < n) {
    if (s.charCodeAt(i) !== 48) {
      i++;
      continue;
    }
    const start = i;
    let end = i;
    let cnt = 1;
    while (end + 2 < n && s.charCodeAt(end + 1) === 49 && s.charCodeAt(end + 2) === 48) {
      end += 2;
      cnt++;
    }
    const leftBlocked = start > 0 && s.charCodeAt(start - 1) === 49;
    const rightBlocked = end + 1 < n && s.charCodeAt(end + 1) === 49;
    if (leftBlocked && rightBlocked && (cnt & 1) === 1) {
      ok = false;
      break;
    }
    i = end + 1;
  }
  out.push(ok ? 'YES' : 'NO');
}
process.stdout.write(out.join('\n') + '\n');
