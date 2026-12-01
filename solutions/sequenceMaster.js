'use strict';

const fs = require('fs');

function solve() {
  const buf = fs.readFileSync(0);
  const len = buf.length;
  let ptr = 0;

  function readInt() {
    while (ptr < len && buf[ptr] <= 32) ptr++;
    let sign = 1;
    if (ptr < len && buf[ptr] === 45) {
      sign = -1;
      ptr++;
    }
    let res = 0;
    while (ptr < len && buf[ptr] > 32) {
      res = res * 10 + (buf[ptr] - 48);
      ptr++;
    }
    return res * sign;
  }

  const t = readInt();
  const out = [];

  for (let tc = 0; tc < t; tc++) {
    const n = readInt();
    const m = 2 * n;
    const p = new Float64Array(m);
    let zeroCost = 0;

    for (let i = 0; i < m; i++) {
      const v = readInt();
      p[i] = v;
      zeroCost += Math.abs(v);
    }

    if (n === 1) {
      out.push(String(Math.abs(p[0] - p[1])));
      continue;
    }

    let ans = zeroCost;

    if (n === 2) {
      let twoCost = 0;
      for (let i = 0; i < m; i++) {
        twoCost += Math.abs(p[i] - 2);
      }
      if (twoCost < ans) ans = twoCost;
    }

    if ((n & 1) === 0) {
      let negOneSum = 0;
      let minDelta = Infinity;
      for (let i = 0; i < m; i++) {
        const c1 = Math.abs(p[i] + 1);
        const c2 = Math.abs(p[i] - n);
        negOneSum += c1;
        const delta = c2 - c1;
        if (delta < minDelta) minDelta = delta;
      }
      const cand = negOneSum + minDelta;
      if (cand < ans) ans = cand;
    }

    out.push(String(ans));
  }

  process.stdout.write(out.join('\n') + '\n');
}

solve();
