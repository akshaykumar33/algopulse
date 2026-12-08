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

  const t = nextInt();
  const out = [];
  for (let tc = 0; tc < t; tc++) {
    const n = nextInt();
    const x = nextInt();
    const first = nextInt();
    let prev = first;
    let mn = first;
    let mx = first;
    let base = 0;
    for (let i = 1; i < n; i++) {
      const v = nextInt();
      base += v >= prev ? v - prev : prev - v;
      if (v < mn) mn = v;
      if (v > mx) mx = v;
      prev = v;
    }
    const last = prev;
    let ans = base;
    if (mn > 1) {
      let c1 = first - 1;
      if (last - 1 < c1) c1 = last - 1;
      if (2 * (mn - 1) < c1) c1 = 2 * (mn - 1);
      ans += c1;
    }
    if (x > mx) {
      let c2 = x - first;
      if (x - last < c2) c2 = x - last;
      if (2 * (x - mx) < c2) c2 = 2 * (x - mx);
      ans += c2;
    }
    out.push(ans);
  }
  process.stdout.write(out.join('\n') + '\n');
}

solve();
