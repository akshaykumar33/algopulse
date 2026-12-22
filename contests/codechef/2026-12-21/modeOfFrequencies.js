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
  const cnt = new Int32Array(11);
  for (let i = 0; i < n; i++) {
    cnt[readInt()]++;
  }
  const fcnt = new Map();
  for (let v = 1; v <= 10; v++) {
    const f = cnt[v];
    if (f > 0) {
      fcnt.set(f, (fcnt.get(f) || 0) + 1);
    }
  }
  let bestF = 0;
  let bestC = -1;
  for (const [f, c] of fcnt) {
    if (c > bestC || (c === bestC && f < bestF)) {
      bestC = c;
      bestF = f;
    }
  }
  out.push(bestF);
}

console.log(out.join('\n'));
