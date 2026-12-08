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
    let firstDiff = -1;
    let hasFixedInside = false;
    let seenFixed = false;
    for (let i = 1; i <= n; i++) {
      const v = nextInt();
      if (v !== i) {
        if (firstDiff === -1) firstDiff = i;
        if (seenFixed) hasFixedInside = true;
      } else {
        if (firstDiff !== -1) seenFixed = true;
      }
    }
    if (firstDiff === -1) out.push(0);
    else if (hasFixedInside) out.push(2);
    else out.push(1);
  }
  process.stdout.write(out.join('\n') + '\n');
}

solve();
