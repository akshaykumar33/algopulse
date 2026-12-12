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
    const n = BigInt(readInt());
    const m = BigInt(readInt());
    const q = n / m;
    const rem = n % m;
    let ans = (q * (q - 1n)) / 2n;
    const half = (m - 1n) / 2n;
    const minRem = rem < half ? rem : half;
    const start2 = m - rem > 1n ? m - rem : 1n;
    const k2 = half >= start2 ? half - start2 + 1n : 0n;
    const k1 = minRem - k2;
    const k0 = half - k1 - k2;
    ans += k2 * (q + 1n) * (q + 1n) + k1 * (q + 1n) * q + k0 * q * q;
    if (m % 2n === 0n) {
      const mid = m / 2n;
      const cm = q + (rem >= mid ? 1n : 0n);
      ans += (cm * (cm - 1n)) / 2n;
    }
    print(ans.toString());
  }
}

solve();
printAll();
