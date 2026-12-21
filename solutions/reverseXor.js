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
  let n = readInt();
  if (n === 0) {
    out.push('YES');
    continue;
  }
  while ((n & 1) === 0) n >>>= 1;
  const s = n.toString(2);
  let ok = true;
  const l = s.length;
  for (let i = 0, j = l - 1; i < j; i++, j--) {
    if (s.charCodeAt(i) !== s.charCodeAt(j)) {
      ok = false;
      break;
    }
  }
  if (ok && (l & 1) === 1 && s.charCodeAt(l >> 1) === 49) {
    ok = false;
  }
  out.push(ok ? 'YES' : 'NO');
}
process.stdout.write(out.join('\n') + '\n');
