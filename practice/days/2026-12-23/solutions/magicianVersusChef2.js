'use strict';

const fs = require('fs');

const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;

function solve() {
  const t = parseInt(data[ptr++], 10);
  const out = [];
  for (let tc = 0; tc < t; tc++) {
    let n = BigInt(data[ptr++]);
    let k = parseInt(data[ptr++], 10);
    if (n === 1n) {
      out.push('1.000000');
      continue;
    }
    if (n === 2n) {
      out.push('0.500000');
      continue;
    }
    if (k === 0) {
      out.push((1 / Number(n)).toFixed(6));
      continue;
    }
    n = (n & 3n) === 2n ? (n >> 1n) + 1n : (n + 1n) >> 1n;
    k--;
    while (k > 0 && n > 1n) {
      n = (n + 1n) >> 1n;
      k--;
    }
    out.push((1 / Number(n)).toFixed(6));
  }
  process.stdout.write(out.join('\n') + '\n');
}

solve();
