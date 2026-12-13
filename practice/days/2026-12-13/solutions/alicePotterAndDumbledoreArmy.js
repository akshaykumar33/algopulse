const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8');
let ptr = 0;

function readInt() {
  const len = input.length;
  while (ptr < len && input.charCodeAt(ptr) <= 32) ptr++;
  let res = 0;
  while (ptr < len) {
    const c = input.charCodeAt(ptr);
    if (c <= 32) break;
    res = res * 10 + (c - 48);
    ptr++;
  }
  return res;
}

function solve() {
  while (ptr < input.length && input.charCodeAt(ptr) <= 32) ptr++;
  if (ptr >= input.length) return;
  const n = readInt();
  const m = readInt();
  const load = new Float64Array(n + 1);
  const BASE = 1000000000;
  let hi = 0;
  let lo = 0;
  const output = new Array(m);
  for (let i = 0; i < m; i++) {
    const p = readInt();
    const t = readInt();
    load[p] += t;
    const v = load[p];
    const vh = Math.floor(v / BASE);
    const vl = v - vh * BASE;
    lo += vl;
    hi += vh;
    if (lo >= BASE) {
      lo -= BASE;
      hi++;
    }
    output[i] = hi === 0 ? String(lo) : hi + String(lo).padStart(9, '0');
  }
  console.log(output.join('\n'));
}

solve();
