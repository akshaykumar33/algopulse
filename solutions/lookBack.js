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
  const t = nextInt();
  const out = [];
  for (let tc = 0; tc < t; tc++) {
    const n = nextInt();
    let prev = nextInt();
    let prevPow = 0;
    let ans = 0;
    for (let i = 1; i < n; i++) {
      const cur = nextInt();
      let s = 0;
      let x = prev;
      let y = cur;
      if (y < x) {
        while (y < x) {
          y *= 2;
          s++;
        }
      } else {
        while (x * 2 <= y) {
          x *= 2;
          s--;
        }
      }
      let curPow = prevPow + s;
      if (curPow < 0) curPow = 0;
      ans += curPow;
      prev = cur;
      prevPow = curPow;
    }
    out.push(ans);
  }
  console.log(out.join('\n'));
}

solve();
