'use strict';

const fs = require('fs');

function solve() {
  const buf = fs.readFileSync(0);
  let pos = 0;
  const len = buf.length;
  function nextInt() {
    while (pos < len && buf[pos] <= 32) pos++;
    let sign = 1;
    if (buf[pos] === 45) { sign = -1; pos++; }
    let v = 0;
    while (pos < len && buf[pos] > 32) v = v * 10 + (buf[pos++] - 48);
    return sign * v;
  }
  while (pos < len && buf[pos] <= 32) pos++;
  if (pos >= len) return;
  const n = nextInt();
  const m = nextInt();
  const cnt = new Map();
  for (let i = 0; i < n * n; i++) {
    const v = nextInt();
    cnt.set(v, (cnt.get(v) || 0) + 1);
  }
  for (let i = 0; i < m * m; i++) {
    const v = nextInt();
    const c = cnt.get(v) || 0;
    if (c === 0) {
      console.log('FALSE');
      return;
    }
    cnt.set(v, c - 1);
  }
  console.log('TRUE');
}

solve();
