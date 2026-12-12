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

const MAXN = 100000;
const ans = new Float64Array(MAXN + 1);
const OFFSET = 500005;
const freq = new Int32Array(2 * OFFSET + 5);

function precompute() {
  freq[OFFSET] = 1;
  let pref = 0;
  let total = 0;
  for (let i = 1; i <= MAXN; i++) {
    let x = i;
    let d = 0;
    while (x > 0) {
      const r = x % 10;
      if (r === 4) d++;
      else if (r === 7) d--;
      x = (x / 10) | 0;
    }
    pref += d;
    const idx = pref + OFFSET;
    total += freq[idx];
    freq[idx]++;
    ans[i] = total;
  }
}

function solve() {
  precompute();
  const t = readInt();
  for (let tc = 0; tc < t; tc++) {
    const n = readInt();
    print(ans[n]);
  }
}

solve();
printAll();
