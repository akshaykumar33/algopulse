'use strict';

const fs = require('fs');

function solve() {
  const buf = fs.readFileSync(0);
  const len = buf.length;
  let ptr = 0;

  function readInt() {
    while (ptr < len && buf[ptr] <= 32) ptr++;
    let sign = 1;
    if (ptr < len && buf[ptr] === 45) {
      sign = -1;
      ptr++;
    }
    let res = 0;
    while (ptr < len && buf[ptr] > 32) {
      res = res * 10 + (buf[ptr] - 48);
      ptr++;
    }
    return res * sign;
  }

  const t = readInt();
  const out = [];

  for (let tc = 0; tc < t; tc++) {
    const n = readInt();
    const m = readInt();
    const grid = new Uint8Array(n * m);
    const cnt = new Int32Array(n);
    let total = 0;

    for (let i = 0; i < n; i++) {
      let rowSum = 0;
      const base = i * m;
      for (let j = 0; j < m; j++) {
        const v = readInt();
        grid[base + j] = v;
        rowSum += v;
      }
      cnt[i] = rowSum;
      total += rowSum;
    }

    if (total % n !== 0) {
      out.push('-1');
      continue;
    }

    const target = total / n;
    const ops = [];
    const big = [];
    const small = [];

    for (let j = 0; j < m; j++) {
      big.length = 0;
      small.length = 0;
      for (let i = 0; i < n; i++) {
        if (cnt[i] > target && grid[i * m + j] === 1) {
          big.push(i);
        } else if (cnt[i] < target && grid[i * m + j] === 0) {
          small.push(i);
        }
      }
      const k = big.length < small.length ? big.length : small.length;
      for (let p = 0; p < k; p++) {
        const r1 = big[p];
        const r2 = small[p];
        cnt[r1]--;
        cnt[r2]++;
        ops.push(`${r1 + 1} ${r2 + 1} ${j + 1}`);
      }
    }

    out.push(String(ops.length));
    for (let i = 0; i < ops.length; i++) {
      out.push(ops[i]);
    }
  }

  process.stdout.write(out.join('\n') + '\n');
}

solve();
