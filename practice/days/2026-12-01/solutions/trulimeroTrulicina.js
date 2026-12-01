'use strict';

const fs = require('fs');

function solve() {
  const buf = fs.readFileSync(0);
  const len = buf.length;
  let ptr = 0;

  function readInt() {
    while (ptr < len && buf[ptr] <= 32) ptr++;
    let res = 0;
    while (ptr < len && buf[ptr] > 32) {
      res = res * 10 + (buf[ptr] - 48);
      ptr++;
    }
    return res;
  }

  const t = readInt();
  const out = [];

  for (let tc = 0; tc < t; tc++) {
    const n = readInt();
    const m = readInt();
    const k = readInt();
    const shift = m % k === 0;

    for (let i = 0; i < n; i++) {
      const row = new Array(m);
      const offset = shift ? (i & 1) : 0;
      const base = i * m;
      for (let j = 0; j < m; j++) {
        row[j] = ((base + j + offset) % k) + 1;
      }
      out.push(row.join(' '));
    }
  }

  process.stdout.write(out.join('\n') + '\n');
}

solve();
