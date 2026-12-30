'use strict';

const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;

function readInt() {
  return parseInt(data[ptr++], 10);
}

function readBig() {
  return BigInt(data[ptr++]);
}

function sum4(k, M30) {
  const x = k % M30;
  let r = x;
  r = (r * (x + 1n)) % M30;
  r = (r * (2n * x + 1n)) % M30;
  const x2 = (x * x) % M30;
  const t = (3n * x2 + 3n * x + M30 - 1n) % M30;
  r = (r * t) % M30;
  return r / 30n;
}

function solve() {
  if (!data.length || data[0] === '') return;
  const T = readInt();
  const out = [];
  for (let tc = 0; tc < T; tc++) {
    const N = readBig();
    const M = readBig();
    if (M === 1n) {
      out.push('0');
      continue;
    }
    const M30 = M * 30n;
    let ans = 0n;
    let l = 1n;
    let prevS = 0n;
    while (l <= N) {
      const q = N / l;
      const r = N / q;
      const curS = sum4(r, M30);
      let diff = curS - prevS;
      if (diff < 0n) diff += M;
      ans = (ans + (q % M) * diff) % M;
      prevS = curS;
      l = r + 1n;
    }
    out.push(ans.toString());
  }
  process.stdout.write(out.join('\n') + '\n');
}

solve();
