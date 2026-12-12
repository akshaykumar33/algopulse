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
    const n = readInt();
    const arr = new Int32Array(n);
    let sum = 0;
    for (let i = 0; i < n; i++) {
      const v = readInt();
      arr[i] = v;
      sum += v;
    }
    arr.sort();
    const q = readInt();
    for (let i = 0; i < q; i++) {
      const x = readInt();
      const y = readInt();
      let lo = 0;
      let hi = n;
      while (lo < hi) {
        const mid = (lo + hi) >>> 1;
        if (arr[mid] >= x) hi = mid;
        else lo = mid + 1;
      }
      let ans = Infinity;
      if (lo < n) {
        const rem = sum - arr[lo];
        const cost = y > rem ? y - rem : 0;
        if (cost < ans) ans = cost;
      }
      if (lo > 0) {
        const rem = sum - arr[lo - 1];
        const cost = (x - arr[lo - 1]) + (y > rem ? y - rem : 0);
        if (cost < ans) ans = cost;
      }
      print(ans);
    }
  }
}

solve();
printAll();
