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

  const n = readInt();
  const xs = new Int32Array(n);
  const ys = new Int32Array(n);
  const idx = new Int32Array(n);

  for (let i = 0; i < n; i++) {
    xs[i] = readInt();
    ys[i] = readInt();
    idx[i] = i;
  }

  idx.sort((a, b) => {
    const da = Math.abs(xs[a]) + Math.abs(ys[a]);
    const db = Math.abs(xs[b]) + Math.abs(ys[b]);
    return da - db;
  });

  const ops = [];
  for (let i = 0; i < n; i++) {
    const id = idx[i];
    const x = xs[id];
    const y = ys[id];
    if (x > 0) ops.push(`1 ${x} R`);
    else if (x < 0) ops.push(`1 ${-x} L`);
    if (y > 0) ops.push(`1 ${y} U`);
    else if (y < 0) ops.push(`1 ${-y} D`);
    ops.push('2');
    if (x > 0) ops.push(`1 ${x} L`);
    else if (x < 0) ops.push(`1 ${-x} R`);
    if (y > 0) ops.push(`1 ${y} D`);
    else if (y < 0) ops.push(`1 ${-y} U`);
    ops.push('3');
  }

  process.stdout.write(ops.length + '\n' + ops.join('\n') + '\n');
}

solve();
