'use strict';
const fs = require('fs');

const buf = fs.readFileSync(0);
let ptr = 0;
const len = buf.length;
function readInt() {
  while (ptr < len && buf[ptr] <= 32) ptr++;
  let num = 0;
  while (ptr < len && buf[ptr] > 32) {
    num = num * 10 + (buf[ptr++] - 48);
  }
  return num;
}

const out = [];
const T = readInt();
for (let tc = 0; tc < T; tc++) {
  const n = readInt();
  const a = new Int32Array(n);
  const b = new Int32Array(n);
  for (let i = 0; i < n; i++) a[i] = readInt();
  for (let i = 0; i < n; i++) b[i] = readInt();
  a.sort();
  b.sort();
  const h = (n - 1) >> 1;
  let ans = 1e18;
  for (let j = 0; j <= h; j++) {
    const s = a[h + j] + b[n - 1 - j];
    if (s < ans) ans = s;
  }
  out.push(ans);
}

console.log(out.join('\n'));
