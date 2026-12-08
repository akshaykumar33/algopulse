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
  let sumA = 0;
  for (let i = 0; i < n; i++) {
    const v = nextInt();
    a[i] = v;
    sumA += v;
  }

  const m = nextInt();
  const b = new Int32Array(m);
  let sumB = 0;
  for (let i = 0; i < m; i++) {
    const v = nextInt();
    b[i] = v;
    sumB += v;
  }

  if (sumA !== sumB) {
    console.log(-1);
    return;
  }

  let i = 0;
  let j = 0;
  let sa = 0;
  let sb = 0;
  let ans = 0;
  while (i < n && j < m) {
    if (sa <= sb) sa += a[i++];
    else sb += b[j++];
    if (sa === sb) {
      ans++;
      sa = 0;
      sb = 0;
    }
  }
  while (i < n) sa += a[i++];
  while (j < m) sb += b[j++];
  if (sa > 0 || sb > 0) ans++;
  console.log(ans);
}

solve();
