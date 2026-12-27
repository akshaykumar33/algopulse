const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim();
const tokens = data.length ? data.split(/\s+/) : [];
let ptr = 0;

const readInt = () => parseInt(tokens[ptr++], 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

const OFFSET = 10000;
const SIZE = 20001;
const INF = 100000;

const minY = new Int32Array(SIZE);
const maxY = new Int32Array(SIZE);

function cross(ax, ay, bx, by, cx, cy) {
  return (bx - ax) * (cy - ay) - (by - ay) * (cx - ax);
}

function solve() {
  if (!tokens.length) return;
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    minY.fill(INF);
    maxY.fill(-INF);
    let minX = SIZE;
    let maxX = -1;
    for (let i = 0; i < n; i++) {
      const x = readInt() + OFFSET;
      const y = readInt();
      if (y < minY[x]) minY[x] = y;
      if (y > maxY[x]) maxY[x] = y;
      if (x < minX) minX = x;
      if (x > maxX) maxX = x;
    }
    const lowerX = [];
    const lowerY = [];
    const upperX = [];
    const upperY = [];
    for (let x = minX; x <= maxX; x++) {
      if (minY[x] === INF) continue;
      const lo = minY[x];
      while (lowerX.length >= 2) {
        const l = lowerX.length;
        if (cross(lowerX[l - 2], lowerY[l - 2], lowerX[l - 1], lowerY[l - 1], x, lo) <= 0) {
          lowerX.pop();
          lowerY.pop();
        } else {
          break;
        }
      }
      lowerX.push(x);
      lowerY.push(lo);

      const hi = maxY[x];
      while (upperX.length >= 2) {
        const l = upperX.length;
        if (cross(upperX[l - 2], upperY[l - 2], upperX[l - 1], upperY[l - 1], x, hi) >= 0) {
          upperX.pop();
          upperY.pop();
        } else {
          break;
        }
      }
      upperX.push(x);
      upperY.push(hi);
    }

    const hx = [];
    const hy = [];
    for (let i = 0; i < lowerX.length; i++) {
      hx.push(lowerX[i]);
      hy.push(lowerY[i]);
    }
    for (let i = upperX.length - 1; i >= 0; i--) {
      const x = upperX[i];
      const y = upperY[i];
      const last = hx.length - 1;
      if (last >= 0 && x === hx[last] && y === hy[last]) continue;
      if (x === hx[0] && y === hy[0]) continue;
      hx.push(x);
      hy.push(y);
    }

    const h = hx.length;
    if (h < 3) {
      print(0);
      continue;
    }

    let ans = 0;
    for (let i = 0; i < h; i++) {
      let k = i + 2;
      if (k >= h) k -= h;
      for (let j = i + 1; j < h; j++) {
        let cur = Math.abs(cross(hx[i], hy[i], hx[j], hy[j], hx[k], hy[k]));
        while (true) {
          const nk = k + 1 === h ? 0 : k + 1;
          const nxt = Math.abs(cross(hx[i], hy[i], hx[j], hy[j], hx[nk], hy[nk]));
          if (nxt > cur) {
            cur = nxt;
            k = nk;
          } else {
            break;
          }
        }
        if (cur > ans) ans = cur;
      }
    }
    print(ans);
  }
}

solve();
printAll();
