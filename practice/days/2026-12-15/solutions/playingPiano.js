'use strict';

const fs = require('fs');

function solve() {
  const buf = fs.readFileSync(0);
  let pos = 0;
  const len = buf.length;
  function nextInt() {
    while (pos < len && buf[pos] <= 32) pos++;
    let v = 0;
    while (pos < len && buf[pos] > 32) {
      v = v * 10 + (buf[pos++] - 48);
    }
    return v;
  }
  while (pos < len && buf[pos] <= 32) pos++;
  if (pos >= len) return;
  const n = nextInt();
  const a = new Int32Array(n);
  for (let i = 0; i < n; i++) a[i] = nextInt();
  const par = new Int8Array(n * 5).fill(-1);
  for (let f = 0; f < 5; f++) par[f] = 5;
  for (let i = 1; i < n; i++) {
    const off = i * 5;
    const prevOff = (i - 1) * 5;
    const diff = a[i] - a[i - 1];
    for (let pf = 0; pf < 5; pf++) {
      if (par[prevOff + pf] === -1) continue;
      if (diff > 0) {
        for (let f = pf + 1; f < 5; f++) par[off + f] = pf;
      } else if (diff < 0) {
        for (let f = 0; f < pf; f++) par[off + f] = pf;
      } else {
        for (let f = 0; f < 5; f++) {
          if (f !== pf) par[off + f] = pf;
        }
      }
    }
  }
  let cur = -1;
  const lastOff = (n - 1) * 5;
  for (let f = 0; f < 5; f++) {
    if (par[lastOff + f] !== -1) {
      cur = f;
      break;
    }
  }
  if (cur === -1) {
    console.log(-1);
    return;
  }
  const ans = new Array(n);
  for (let i = n - 1; i >= 0; i--) {
    ans[i] = cur + 1;
    cur = par[i * 5 + cur];
  }
  console.log(ans.join(' '));
}

solve();
