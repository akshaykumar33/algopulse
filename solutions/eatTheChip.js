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
    nextInt();
    const w = nextInt();
    const xa = nextInt();
    const ya = nextInt();
    const xb = nextInt();
    const yb = nextInt();

    if (xa >= xb) {
      out.push('Draw');
      continue;
    }

    const dx = xb - xa;
    if ((dx & 1) === 1) {
      const k = (dx + 1) >> 1;
      const la = Math.max(1, ya - k);
      const ra = Math.min(w, ya + k);
      const lb = Math.max(1, yb - (k - 1));
      const rb = Math.min(w, yb + (k - 1));
      out.push(la <= lb && rb <= ra ? 'Alice' : 'Draw');
    } else {
      const k = dx >> 1;
      const la = Math.max(1, ya - k);
      const ra = Math.min(w, ya + k);
      const lb = Math.max(1, yb - k);
      const rb = Math.min(w, yb + k);
      out.push(lb <= la && ra <= rb ? 'Bob' : 'Draw');
    }
  }
  process.stdout.write(out.join('\n') + '\n');
}

solve();
