'use strict';

const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8');
const len = input.length;
let pos = 0;

function readBigInt() {
  while (pos < len && input.charCodeAt(pos) <= 32) pos++;
  if (pos >= len) return 0n;
  const start = pos;
  while (pos < len && input.charCodeAt(pos) > 32) pos++;
  return BigInt(input.slice(start, pos));
}

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  if (len === 0) return;
  const t = Number(readBigInt());
  for (let tc = 0; tc < t; tc++) {
    const n = readBigInt();
    if (n <= 1n) {
      print(0);
      continue;
    }
    let ans = 0n;
    for (let b = 0n; (1n << b) <= n; b++) {
      const p = 1n << b;
      ans += ((n + p) >> (b + 1n)) * p;
    }
    if ((n & (n - 1n)) !== 0n) ans -= 1n;
    print(ans.toString());
  }
}

solve();
printAll();
