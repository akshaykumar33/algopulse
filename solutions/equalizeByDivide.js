'use strict';

const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let idx = 0;

function solve() {
  const t = Number(data[idx++]);
  const out = [];
  for (let tc = 0; tc < t; tc++) {
    const n = Number(data[idx++]);
    const a = new Int32Array(n);
    let mn = 2e9;
    let mx = -1;
    let hasOne = false;
    for (let i = 0; i < n; i++) {
      const v = Number(data[idx++]);
      a[i] = v;
      if (v < mn) mn = v;
      if (v > mx) mx = v;
      if (v === 1) hasOne = true;
    }
    if (mn === mx) {
      out.push('0');
      continue;
    }
    if (hasOne) {
      out.push('-1');
      continue;
    }
    const ops = [];
    while (true) {
      let mnIdx = 0;
      let mxIdx = 0;
      for (let i = 1; i < n; i++) {
        if (a[i] < a[mnIdx]) mnIdx = i;
        if (a[i] > a[mxIdx]) mxIdx = i;
      }
      if (a[mnIdx] === a[mxIdx]) break;
      a[mxIdx] = Math.floor((a[mxIdx] + a[mnIdx] - 1) / a[mnIdx]);
      ops.push((mxIdx + 1) + ' ' + (mnIdx + 1));
    }
    out.push(ops.length);
    for (let i = 0; i < ops.length; i++) out.push(ops[i]);
  }
  console.log(out.join('\n'));
}

solve();
