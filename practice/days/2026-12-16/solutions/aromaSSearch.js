'use strict';

const fs = require('fs');

function absB(x) {
  return x < 0n ? -x : x;
}

function solve() {
  const tokens = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
  if (tokens.length < 9 || tokens[0] === '') return;
  let x = BigInt(tokens[0]);
  let y = BigInt(tokens[1]);
  const ax = BigInt(tokens[2]);
  const ay = BigInt(tokens[3]);
  const bx = BigInt(tokens[4]);
  const by = BigInt(tokens[5]);
  const xs = BigInt(tokens[6]);
  const ys = BigInt(tokens[7]);
  const t = BigInt(tokens[8]);
  const LIM = 30000000000000000n;
  const pts = [];
  while (x <= LIM && y <= LIM) {
    pts.push([x, y]);
    x = ax * x + bx;
    y = ay * y + by;
  }
  let ans = 0;
  for (let i = 0; i < pts.length; i++) {
    const d0 = absB(xs - pts[i][0]) + absB(ys - pts[i][1]);
    if (d0 > t) continue;
    for (let j = 0; j < pts.length; j++) {
      const d1 = absB(pts[i][0] - pts[j][0]) + absB(pts[i][1] - pts[j][1]);
      if (d0 + d1 <= t) {
        const cnt = Math.abs(i - j) + 1;
        if (cnt > ans) ans = cnt;
      }
    }
  }
  console.log(ans);
}

solve();
