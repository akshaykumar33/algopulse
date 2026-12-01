'use strict';
const fs = require('fs');

function solve() {
  const data = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
  let ptr = 0;
  const n = parseInt(data[ptr++], 10);
  const c = new Int32Array(n);
  for (let i = 0; i < n; i++) c[i] = parseInt(data[ptr++], 10);
  const arr = new Int32Array(n);
  for (let i = 0; i < n; i++) arr[i] = i + 1;
  const out = [];
  for (let v = 2; v <= n; v++) {
    for (let j = v - 1; j > 0; j--) {
      const tmp = arr[j - 1];
      arr[j - 1] = arr[j];
      arr[j] = tmp;
      out.push(arr[j - 1] + ' ' + arr[j]);
    }
  }
  for (let i = 0; i < n; i++) {
    const target = c[i];
    let idx = i;
    while (arr[idx] !== target) idx++;
    for (let j = idx; j > i; j--) {
      const tmp = arr[j - 1];
      arr[j - 1] = arr[j];
      arr[j] = tmp;
      out.push(arr[j - 1] + ' ' + arr[j]);
    }
  }
  process.stdout.write(out.length + '\n' + (out.length ? out.join('\n') + '\n' : ''));
}

solve();
