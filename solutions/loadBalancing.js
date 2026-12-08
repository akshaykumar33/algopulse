'use strict';
const fs = require('fs');

function solve() {
  const buf = fs.readFileSync(0);
  const len = buf.length;
  let ptr = 0;
  function nextInt() {
    while (ptr < len && buf[ptr] <= 32) ptr++;
    let v = 0;
    while (ptr < len && buf[ptr] > 32) {
      v = v * 10 + (buf[ptr] - 48);
      ptr++;
    }
    return v;
  }

  const n = nextInt();
  const a = new Int32Array(n);
  let sum = 0;
  for (let i = 0; i < n; i++) {
    const v = nextInt();
    a[i] = v;
    sum += v;
  }
  a.sort();

  const q = Math.floor(sum / n);
  const r = sum % n;
  const split = n - r;
  let ans = 0;
  for (let i = 0; i < n; i++) {
    const target = i < split ? q : q + 1;
    if (a[i] > target) ans += a[i] - target;
  }
  console.log(ans);
}

solve();
