'use strict';
const fs = require('fs');

function solve() {
  const data = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
  let ptr = 0;
  const t = parseInt(data[ptr++], 10);
  const out = new Array(t);
  for (let tc = 0; tc < t; tc++) {
    const n = parseInt(data[ptr++], 10);
    const m = parseInt(data[ptr++], 10);
    const k = parseInt(data[ptr++], 10);
    const a = new Int32Array(n);
    for (let i = 0; i < n; i++) a[i] = parseInt(data[ptr++], 10);
    const c = k < m - 1 ? k : m - 1;
    const u = m - 1 - c;
    const gap = n - m;
    let ans = 0;
    for (let x = 0; x <= c; x++) {
      let worst = 2000000000;
      for (let y = 0; y <= u; y++) {
        const l = x + y;
        const v1 = a[l];
        const v2 = a[l + gap];
        const take = v1 > v2 ? v1 : v2;
        if (take < worst) worst = take;
      }
      if (worst > ans) ans = worst;
    }
    out[tc] = ans;
  }
  process.stdout.write(out.join('\n') + '\n');
}

solve();
