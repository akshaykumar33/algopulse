'use strict';

const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;

const nextInt = () => Number(data[ptr++]);

function solve() {
  const t = nextInt();
  const out = new Array(t);
  for (let tc = 0; tc < t; tc++) {
    const n = nextInt();
    const c0 = [0, 0, 0];
    const c1 = [0, 0, 0];
    const c2 = [0, 0, 0];
    const cs = [c0, c1, c2];
    for (let i = 0; i < n; i++) {
      const r = nextInt() % 3;
      const cls = cs[i % 3];
      cls[0] += (3 - r) % 3;
      cls[1] += (4 - r) % 3;
      cls[2] += (5 - r) % 3;
    }
    let best = 1e18;
    for (let r0 = 0; r0 < 3; r0++) {
      for (let r1 = 0; r1 < 3; r1++) {
        const r2 = (6 - r0 - r1) % 3;
        const cost = c0[r0] + c1[r1] + c2[r2];
        if (cost < best) best = cost;
      }
    }
    out[tc] = best;
  }
  process.stdout.write(out.join('\n') + '\n');
}

solve();
