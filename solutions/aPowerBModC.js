'use strict';

const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8');
let pos = 0;

function readInt() {
  const n = input.length;
  while (pos < n && input.charCodeAt(pos) <= 32) pos++;
  if (pos >= n) return 0;
  let sign = 1;
  if (input.charCodeAt(pos) === 45) {
    sign = -1;
    pos++;
  }
  let res = 0;
  while (pos < n) {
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
  const t = readInt();
  for (let tc = 0; tc < t; tc++) {
    const a = BigInt(readInt());
    if (a === 2n) {
      print('4 8');
    } else {
      const b = 2n * a;
      const c = a * a;
      print(`${b} ${c}`);
    }
  }
}

solve();
printAll();
