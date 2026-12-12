'use strict';

const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8');
const len = input.length;
let pos = 0;

function readInt() {
  while (pos < len && input.charCodeAt(pos) <= 32) pos++;
  if (pos >= len) return 0;
  let sign = 1;
  if (input.charCodeAt(pos) === 45) {
    sign = -1;
    pos++;
  }
  let res = 0;
  while (pos < len) {
    const c = input.charCodeAt(pos);
    if (c <= 32) break;
    res = res * 10 + (c - 48);
    pos++;
  }
  return res * sign;
}

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  if (len === 0) return;
  const t = readInt();
  for (let tc = 0; tc < t; tc++) {
    const n = readInt();
    const xs = new Float64Array(n);
    const ys = new Float64Array(n);
    for (let i = 0; i < n; i++) {
      xs[i] = readInt();
      ys[i] = readInt();
    }
    if (n & 1) {
      print(1);
      continue;
    }
    xs.sort();
    ys.sort();
    const mid = n >>> 1;
    const dx = BigInt(xs[mid] - xs[mid - 1] + 1);
    const dy = BigInt(ys[mid] - ys[mid - 1] + 1);
    print((dx * dy).toString());
  }
}

solve();
printAll();
