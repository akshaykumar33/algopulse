const fs = require('fs');
const data = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

const readInt = () => parseInt(data[ptr++], 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function cross(ax, ay, bx, by, cx, cy) {
  return (bx - ax) * (cy - ay) - (by - ay) * (cx - ax);
}

function properIntersect(ax, ay, bx, by, cx, cy, dx, dy) {
  const d1 = cross(ax, ay, bx, by, cx, cy);
  const d2 = cross(ax, ay, bx, by, dx, dy);
  const d3 = cross(cx, cy, dx, dy, ax, ay);
  const d4 = cross(cx, cy, dx, dy, bx, by);
  return ((d1 > 0 && d2 < 0) || (d1 < 0 && d2 > 0)) &&
         ((d3 > 0 && d4 < 0) || (d3 < 0 && d4 > 0));
}

function isSimpleQuad(x, y, a, b, c, d) {
  if (properIntersect(x[a], y[a], x[b], y[b], x[c], y[c], x[d], y[d])) return false;
  if (properIntersect(x[b], y[b], x[c], y[c], x[d], y[d], x[a], y[a])) return false;
  return true;
}

function solve() {
  if (data.length === 0 || data[0] === '') return;
  const T = readInt();
  for (let tc = 0; tc < T; tc++) {
    const n = readInt();
    const x = new Float64Array(n);
    const y = new Float64Array(n);
    for (let i = 0; i < n; i++) {
      x[i] = readInt();
      y[i] = readInt();
    }

    let bestSq = 0;
    if (n >= 5) {
      for (let i = 0; i < n; i++) {
        const xi = x[i];
        const yi = y[i];
        for (let j = i + 1; j < n; j++) {
          const dx = xi - x[j];
          const dy = yi - y[j];
          const d = dx * dx + dy * dy;
          if (d > bestSq) bestSq = d;
        }
      }
    } else {
      for (let i = 0; i < 4; i++) {
        for (let j = i + 1; j < 4; j++) {
          const rem = [];
          for (let k = 0; k < 4; k++) {
            if (k !== i && k !== j) rem.push(k);
          }
          const c = rem[0];
          const d = rem[1];
          if (isSimpleQuad(x, y, i, j, c, d) || isSimpleQuad(x, y, i, j, d, c)) {
            const dx = x[i] - x[j];
            const dy = y[i] - y[j];
            const distSq = dx * dx + dy * dy;
            if (distSq > bestSq) bestSq = distSq;
          }
        }
      }
    }
    print(Math.sqrt(bestSq).toFixed(10));
  }
}

solve();
printAll();
