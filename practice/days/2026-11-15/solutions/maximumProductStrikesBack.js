'use strict';
const fs = require('fs');

function solve() {
  const buf = fs.readFileSync(0);
  const len = buf.length;
  let ptr = 0;
  function nextInt() {
    while (ptr < len && buf[ptr] <= 32) ptr++;
    let sign = 1;
    if (ptr < len && buf[ptr] === 45) {
      sign = -1;
      ptr++;
    }
    let v = 0;
    while (ptr < len && buf[ptr] > 32) {
      v = v * 10 + (buf[ptr] - 48);
      ptr++;
    }
    return v * sign;
  }

  const t = nextInt();
  const out = [];
  for (let tc = 0; tc < t; tc++) {
    const n = nextInt();
    const a = new Int8Array(n);
    for (let i = 0; i < n; i++) a[i] = nextInt();

    let bestTwos = 0;
    let bestX = n;
    let bestY = 0;

    let i = 0;
    while (i < n) {
      if (a[i] === 0) {
        i++;
        continue;
      }
      const l = i;
      let neg = 0;
      let twos = 0;
      let firstNeg = -1;
      let lastNeg = -1;
      while (i < n && a[i] !== 0) {
        const v = a[i];
        if (v < 0) {
          neg++;
          if (firstNeg === -1) firstNeg = i;
          lastNeg = i;
        }
        if (v === 2 || v === -2) twos++;
        i++;
      }
      const r = i - 1;
      if ((neg & 1) === 0) {
        if (twos > bestTwos) {
          bestTwos = twos;
          bestX = l;
          bestY = n - 1 - r;
        }
      } else {
        let dropLeftTwos = 0;
        for (let j = l; j <= firstNeg; j++) {
          if (a[j] === 2 || a[j] === -2) dropLeftTwos++;
        }
        const candL = twos - dropLeftTwos;
        if (candL > bestTwos) {
          bestTwos = candL;
          bestX = firstNeg + 1;
          bestY = n - 1 - r;
        }
        let dropRightTwos = 0;
        for (let j = lastNeg; j <= r; j++) {
          if (a[j] === 2 || a[j] === -2) dropRightTwos++;
        }
        const candR = twos - dropRightTwos;
        if (candR > bestTwos) {
          bestTwos = candR;
          bestX = l;
          bestY = n - lastNeg;
        }
      }
    }
    out.push(bestX + ' ' + bestY);
  }
  process.stdout.write(out.join('\n') + '\n');
}

solve();
