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
  let curA = 0, mxA = 0;
  for (let i = 0; i < n; i++) {
    const v = readInt();
    if (v > 0) {
      curA++;
      if (curA > mxA) mxA = curA;
    } else {
      curA = 0;
    }
  }
  let curB = 0, mxB = 0;
  for (let i = 0; i < n; i++) {
    const v = readInt();
    if (v > 0) {
      curB++;
      if (curB > mxB) mxB = curB;
    } else {
      curB = 0;
    }
  }
  if (mxA > mxB) out.push('TARA');
  else if (mxB > mxA) out.push('NEEL');
  else out.push('DRAW');
}

console.log(out.join('\n'));
