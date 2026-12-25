const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let inputIndex = 0;

const readNum = () => Number(input[inputIndex++]);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const dx8 = [-1, -1, -1, 0, 0, 1, 1, 1];
  const dy8 = [-1, 0, 1, -1, 1, -1, 0, 1];

  while (inputIndex < input.length) {
    const n = readNum();
    if (n === 0) break;

    const xs = new Float64Array(n);
    const ys = new Float64Array(n);
    let sx = 0;
    let sy = 0;
    for (let i = 0; i < n; i++) {
      xs[i] = readNum();
      ys[i] = readNum();
      sx += xs[i];
      sy += ys[i];
    }

    function distSum(x, y) {
      let s = 0;
      for (let i = 0; i < n; i++) {
        const dx = x - xs[i];
        const dy = y - ys[i];
        s += Math.hypot(dx, dy);
      }
      return s;
    }

    let cx = sx / n;
    let cy = sy / n;
    for (let it = 0; it < 120; it++) {
      let numX = 0;
      let numY = 0;
      let den = 0;
      let hit = false;
      for (let i = 0; i < n; i++) {
        const dx = cx - xs[i];
        const dy = cy - ys[i];
        const d = Math.hypot(dx, dy);
        if (d < 1e-9) {
          hit = true;
          continue;
        }
        const w = 1 / d;
        numX += xs[i] * w;
        numY += ys[i] * w;
        den += w;
      }
      if (hit || den === 0) break;
      const nx = numX / den;
      const ny = numY / den;
      if (Math.hypot(nx - cx, ny - cy) < 1e-4) {
        cx = nx;
        cy = ny;
        break;
      }
      cx = nx;
      cy = ny;
    }

    let bx = Math.round(cx);
    let by = Math.round(cy);
    let best = distSum(bx, by);

    let step = 1 << 20;
    while (step >= 1) {
      let improved = true;
      while (improved) {
        improved = false;
        for (let k = 0; k < 8; k++) {
          const nx = bx + dx8[k] * step;
          const ny = by + dy8[k] * step;
          const val = distSum(nx, ny);
          if (val < best - 1e-9) {
            best = val;
            bx = nx;
            by = ny;
            improved = true;
          }
        }
      }
      step = Math.floor(step / 2);
    }

    print(best.toFixed(6));
  }
}

solve();
printAll();
