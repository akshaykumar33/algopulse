'use strict';

const fs = require('fs');
const buf = fs.readFileSync(0);
let ptr = 0;
const len = buf.length;

const readInt = () => {
  while (ptr < len && buf[ptr] <= 32) ptr++;
  if (ptr >= len) return NaN;
  let num = 0;
  while (ptr < len && buf[ptr] > 32) {
    num = num * 10 + (buf[ptr++] - 48);
  }
  return num;
};

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const T = readInt();
  if (isNaN(T)) return;
  for (let t = 0; t < T; t++) {
    while (ptr < len && buf[ptr] <= 32) ptr++;
    const start = ptr;
    while (ptr < len && buf[ptr] > 32) ptr++;
    const n = ptr - start;
    if (n <= 1) {
      print(0);
      continue;
    }
    let eq = 0;
    for (let i = start; i + 1 < ptr; i++) {
      if (buf[i] === buf[i + 1]) eq++;
    }
    const nb = BigInt(n);
    const totalSub = (nb * (nb + 1n)) >> 1n;
    const eqb = BigInt(eq);
    const ans = eqb * (totalSub - nb) + (nb - 1n - eqb) * nb;
    print(ans.toString());
  }
}

solve();
printAll();
