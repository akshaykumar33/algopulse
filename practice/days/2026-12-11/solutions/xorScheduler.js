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
    const x = BigInt(readInt());
    const y = BigInt(readInt());
    const n = BigInt(readInt());
    const lim = n + 1n;
    let cur = 0n;
    const blocks = [];
    for (let b = 30n; b >= 0n; b--) {
      if ((lim >> b) & 1n) {
        const sz = 1n << b;
        const mask = ~(sz - 1n);
        const l = (cur ^ x) & mask;
        const m = (cur ^ y) & mask;
        const r = sz * (m + 1n) + (sz * (sz - 1n)) / 2n;
        blocks.push([l, r]);
        cur += sz;
      }
    }
    blocks.sort((a, b) => (a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0));
    let time = 0n;
    for (let i = 0; i < blocks.length; i++) {
      const l = blocks[i][0];
      const r = blocks[i][1];
      time = (time > l ? time : l) + r;
    }
    print(time.toString());
  }
}

solve();
printAll();
