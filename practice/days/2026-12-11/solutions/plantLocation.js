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
    const a = readInt();
    const b = readInt();
    const c = readInt();
    if (a === 0 && b === 0) {
      for (let i = 0; i < n; i++) {
        readInt();
        readInt();
      }
      print('NO');
      continue;
    }
    const norm = Math.hypot(a, b);
    const ba = BigInt(a);
    const bb = BigInt(b);
    const bc = BigInt(c);
    const p = new Float64Array(n);
    const h2 = new Float64Array(n);
    let lo = Infinity;
    let hi = -Infinity;
    for (let i = 0; i < n; i++) {
      const bx = BigInt(readInt());
      const by = BigInt(readInt());
      const pi = Number(ba * by - bb * bx) / norm;
      const hiVal = Number(ba * bx + bb * by + bc) / norm;
      p[i] = pi;
      h2[i] = hiVal * hiVal;
      if (pi < lo) lo = pi;
      if (pi > hi) hi = pi;
    }
    for (let it = 0; it < 100; it++) {
      const mid = 0.5 * (lo + hi);
      let deriv = 0;
      for (let i = 0; i < n; i++) {
        const dx = mid - p[i];
        const d = Math.sqrt(dx * dx + h2[i]);
        if (d > 0) deriv += dx / d;
      }
      if (deriv < 0) lo = mid;
      else hi = mid;
    }
    const opt = 0.5 * (lo + hi);
    let ans = 0;
    for (let i = 0; i < n; i++) {
      const dx = opt - p[i];
      ans += Math.sqrt(dx * dx + h2[i]);
    }
    print(ans.toFixed(6));
  }
}

solve();
printAll();
