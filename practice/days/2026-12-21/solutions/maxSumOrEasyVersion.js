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
  readInt();
  const r = readInt();
  const a = new Int32Array(r + 1);
  let hi = r;
  let sum = 0;
  while (hi >= 0) {
    if (hi === 0) {
      a[0] = 0;
      break;
    }
    let mask = 1;
    while (mask <= hi) mask <<= 1;
    mask -= 1;
    const lo = mask ^ hi;
    for (let x = lo; x <= hi; x++) {
      a[x] = mask ^ x;
      sum += mask;
    }
    hi = lo - 1;
  }
  out.push(sum);
  out.push(a.join(' '));
}
process.stdout.write(out.join('\n') + '\n');
