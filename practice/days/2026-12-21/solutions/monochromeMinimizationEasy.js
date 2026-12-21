'use strict';

const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;

const nextBigInt = () => BigInt(data[ptr++]);
const nextInt = () => Number(data[ptr++]);

function solve() {
  const t = nextInt();
  const out = [];
  for (let tc = 0; tc < t; tc++) {
    const n = nextInt();
    const m = nextInt();
    const x = new Array(n);
    const y = new Array(m);
    for (let i = 0; i < n; i++) x[i] = nextBigInt();
    for (let j = 0; j < m; j++) y[j] = nextBigInt();
    x.sort((a, b) => (a < b ? -1 : a > b ? 1 : 0));
    y.sort((a, b) => (a < b ? -1 : a > b ? 1 : 0));
    const x0 = x[0];
    const xN = x[n - 1];
    const y0 = y[0];
    const yM = y[m - 1];
    let best = 1n << 62n;
    for (let i = 1; i < n; i++) {
      const xi = x[i];
      const xim = x[i - 1];
      const dx1 = xim - x0;
      const dx2 = xN - xi;
      for (let j = 1; j < m; j++) {
        const yj = y[j];
        const yjm = y[j - 1];
        const dy1 = yjm - y0;
        const dy2 = yM - yj;
        let a = dx1 * yjm;
        let b = dy1 * xim;
        let c = dx2 * yM;
        let d = dy2 * xN;
        let mx1 = a > b ? a : b;
        if (c > mx1) mx1 = c;
        if (d > mx1) mx1 = d;
        if (mx1 < best) best = mx1;
        a = dx1 * yM;
        b = dy2 * xim;
        c = dx2 * yjm;
        d = dy1 * xN;
        let mx2 = a > b ? a : b;
        if (c > mx2) mx2 = c;
        if (d > mx2) mx2 = d;
        if (mx2 < best) best = mx2;
      }
    }
    out.push(best.toString());
  }
  process.stdout.write(out.join('\n') + '\n');
}

solve();
