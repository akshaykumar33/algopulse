const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
const nextInt = () => parseInt(data[ptr++], 10);

const out = [];

function solve() {
  const t = nextInt();
  for (let tc = 0; tc < t; tc++) {
    const n = nextInt();
    const ax = nextInt();
    const ay = nextInt();
    const bx = nextInt();
    const by = nextInt();

    const xs = new Int32Array(n);
    const ys = new Int32Array(n);
    for (let i = 0; i < n; i++) xs[i] = nextInt();
    for (let i = 0; i < n; i++) ys[i] = nextInt();

    const order = new Int32Array(n);
    for (let i = 0; i < n; i++) order[i] = i;
    order.sort((i, j) => xs[i] - xs[j]);

    let prevLo = ay;
    let prevHi = ay;
    let dpLo = 0;
    let dpHi = 0;

    let i = 0;
    while (i < n) {
      const curX = xs[order[i]];
      let lo = ys[order[i]];
      let hi = lo;
      i++;
      while (i < n && xs[order[i]] === curX) {
        const y = ys[order[i]];
        if (y < lo) lo = y;
        if (y > hi) hi = y;
        i++;
      }
      const span = hi - lo;
      const toLo1 = dpLo + Math.abs(prevLo - hi);
      const toLo2 = dpHi + Math.abs(prevHi - hi);
      const newDpLo = (toLo1 < toLo2 ? toLo1 : toLo2) + span;

      const toHi1 = dpLo + Math.abs(prevLo - lo);
      const toHi2 = dpHi + Math.abs(prevHi - lo);
      const newDpHi = (toHi1 < toHi2 ? toHi1 : toHi2) + span;

      prevLo = lo;
      prevHi = hi;
      dpLo = newDpLo;
      dpHi = newDpHi;
    }

    const end1 = dpLo + Math.abs(prevLo - by);
    const end2 = dpHi + Math.abs(prevHi - by);
    const vert = end1 < end2 ? end1 : end2;
    out.push((bx - ax) + vert);
  }
}

solve();
console.log(out.join('\n'));
