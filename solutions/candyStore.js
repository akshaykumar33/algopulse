'use strict';

const fs = require('fs');

function gcd(a, b) {
  while (b !== 0n) {
    const t = a % b;
    a = b;
    b = t;
  }
  return a;
}

function solve() {
  const buf = fs.readFileSync(0);
  let pos = 0;
  const len = buf.length;
  function nextBig() {
    while (pos < len && buf[pos] <= 32) pos++;
    let v = 0n;
    while (pos < len && buf[pos] > 32) v = v * 10n + BigInt(buf[pos++] - 48);
    return v;
  }
  while (pos < len && buf[pos] <= 32) pos++;
  if (pos >= len) return;
  const t = Number(nextBig());
  const out = [];
  for (let tc = 0; tc < t; tc++) {
    const n = Number(nextBig());
    let ans = 1;
    let curG = 0n;
    let curL = 1n;
    for (let i = 0; i < n; i++) {
      const a = nextBig();
      const b = nextBig();
      const ng = curG === 0n ? a * b : gcd(curG, a * b);
      const nl = (curL / gcd(curL, b)) * b;
      if (ng % nl !== 0n) {
        ans++;
        curG = a * b;
        curL = b;
      } else {
        curG = ng;
        curL = nl;
      }
    }
    out.push(ans);
  }
  console.log(out.join('\n'));
}

solve();
