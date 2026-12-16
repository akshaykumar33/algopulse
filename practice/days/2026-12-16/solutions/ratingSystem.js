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
  const t = nextInt();
  const out = [];
  for (let tc = 0; tc < t; tc++) {
    const n = nextInt();
    let pref = 0;
    let mx = 0;
    let bestDrop = 0;
    let ans = 0;
    for (let i = 0; i < n; i++) {
      pref += nextInt();
      if (pref > mx) mx = pref;
      if (mx - pref > bestDrop) {
        bestDrop = mx - pref;
        ans = mx;
      }
    }
    out.push(ans);
  }
  console.log(out.join('\n'));
}

solve();
