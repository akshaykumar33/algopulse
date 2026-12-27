const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let idx = 0;

const readInt = () => parseInt(input[idx++], 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function less(d1, x1, y1, d2, x2, y2) {
  if (d1 !== d2) return d1 < d2;
  if (x1 !== x2) return x1 < x2;
  return y1 < y2;
}

function solve() {
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    const hd = [];
    const hx = [];
    const hy = [];

    const push = (d, x, y) => {
      let i = hd.length;
      hd.push(d);
      hx.push(x);
      hy.push(y);
      while (i > 0) {
        const p = (i - 1) >> 1;
        if (!less(hd[i], hx[i], hy[i], hd[p], hx[p], hy[p])) break;
        const td = hd[i]; hd[i] = hd[p]; hd[p] = td;
        const tx = hx[i]; hx[i] = hx[p]; hx[p] = tx;
        const ty = hy[i]; hy[i] = hy[p]; hy[p] = ty;
        i = p;
      }
    };

    const pop = () => {
      const rx = hx[0];
      const ry = hy[0];
      const ld = hd.pop();
      const lx = hx.pop();
      const ly = hy.pop();
      const len = hd.length;
      if (len > 0) {
        hd[0] = ld;
        hx[0] = lx;
        hy[0] = ly;
        let i = 0;
        while (true) {
          let best = i;
          const l = (i << 1) + 1;
          const r = l + 1;
          if (l < len && less(hd[l], hx[l], hy[l], hd[best], hx[best], hy[best])) best = l;
          if (r < len && less(hd[r], hx[r], hy[r], hd[best], hx[best], hy[best])) best = r;
          if (best === i) break;
          const td = hd[i]; hd[i] = hd[best]; hd[best] = td;
          const tx = hx[i]; hx[i] = hx[best]; hx[best] = tx;
          const ty = hy[i]; hy[i] = hy[best]; hy[best] = ty;
          i = best;
        }
      }
      return rx + ' ' + ry;
    };

    let diag = 0;
    let tx = 0;

    for (let i = 0; i < n; i++) {
      const kind = readInt();
      const ty = diag - tx;
      const fd = diag * 3 + 2;
      const fx = tx * 3 + 1;
      const fy = ty * 3 + 1;

      if (kind === 0 || hd.length === 0 || less(fd, fx, fy, hd[0], hx[0], hy[0])) {
        print(fx + ' ' + fy);
        push(fd + 1, fx, fy + 1);
        push(fd + 1, fx + 1, fy);
        push(fd + 4, fx + 1, fy + 1);
        tx++;
        if (tx > diag) {
          diag++;
          tx = 0;
        }
      } else {
        print(pop());
      }
    }
  }
}

solve();
printAll();
