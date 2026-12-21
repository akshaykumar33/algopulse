'use strict';

const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;

const nextInt = () => Number(data[ptr++]);

function solve() {
  const t = nextInt();
  const out = [];
  for (let tc = 0; tc < t; tc++) {
    const n = nextInt();
    let base = 0;
    const a = new Array(n);
    for (let i = 0; i < n; i++) {
      const v = nextInt();
      a[i] = v;
      base += v;
    }
    const k = nextInt();
    const x = nextInt();
    if (x === 0) {
      out.push(base);
      continue;
    }
    const d = new Array(n);
    for (let i = 0; i < n; i++) {
      d[i] = (a[i] ^ x) - a[i];
    }
    if (k === n) {
      let sumD = 0;
      for (let i = 0; i < n; i++) sumD += d[i];
      out.push(base + (sumD > 0 ? sumD : 0));
    } else if ((k & 1) === 1) {
      let sumPos = 0;
      for (let i = 0; i < n; i++) if (d[i] > 0) sumPos += d[i];
      out.push(base + sumPos);
    } else {
      d.sort((p, q) => q - p);
      let best = 0;
      let pref = 0;
      for (let i = 0; i + 1 < n; i += 2) {
        pref += d[i] + d[i + 1];
        if (pref > best) best = pref;
      }
      out.push(base + best);
    }
  }
  process.stdout.write(out.join('\n') + '\n');
}

solve();
