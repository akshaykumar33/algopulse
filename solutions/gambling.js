'use strict';

const fs = require('fs');

function solve() {
  const buf = fs.readFileSync(0);
  let pos = 0;
  const len = buf.length;
  function nextInt() {
    while (pos < len && buf[pos] <= 32) pos++;
    let v = 0;
    while (pos < len && buf[pos] > 32) v = v * 10 + (buf[pos++] - 48);
    return v;
  }
  while (pos < len && buf[pos] <= 32) pos++;
  if (pos >= len) return;
  const t = nextInt();
  const out = [];
  for (let tc = 0; tc < t; tc++) {
    const n = nextInt();
    const posMap = new Map();
    for (let i = 1; i <= n; i++) {
      const x = nextInt();
      let arr = posMap.get(x);
      if (!arr) {
        arr = [];
        posMap.set(x, arr);
      }
      arr.push(i);
    }
    let bestScore = 0, bestA = 0, bestL = 1, bestR = 1;
    for (const [val, idxs] of posMap) {
      let cur = 1;
      let start = idxs[0];
      if (cur > bestScore) {
        bestScore = cur; bestA = val; bestL = start; bestR = start;
      }
      for (let i = 1; i < idxs.length; i++) {
        cur = cur - (idxs[i] - idxs[i - 1] - 1) + 1;
        if (cur < 1) {
          cur = 1;
          start = idxs[i];
        }
        if (cur > bestScore) {
          bestScore = cur;
          bestA = val;
          bestL = start;
          bestR = idxs[i];
        }
      }
    }
    out.push(bestA + ' ' + bestL + ' ' + bestR);
  }
  console.log(out.join('\n'));
}

solve();
