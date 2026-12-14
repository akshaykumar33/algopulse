const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

const output = [];

function solve() {
  if (input.length === 0 || input[0] === '') return;
  const T = parseInt(input[ptr++], 10);
  for (let t = 0; t < T; t++) {
    const n = parseInt(input[ptr++], 10);
    const xs = new Int32Array(n);
    const ys = new Int32Array(n);
    for (let i = 0; i < n; i++) {
      xs[i] = parseInt(input[ptr++], 10);
      ys[i] = parseInt(input[ptr++], 10);
    }
    let killed = 0;
    const total = (n * (n - 1) * (n - 2) / 6) * (n - 3);
    for (let i = 0; i < n; i++) {
      const xi = xs[i];
      const yi = ys[i];
      for (let j = i + 1; j < n; j++) {
        const xj = xs[j];
        const yj = ys[j];
        for (let k = j + 1; k < n; k++) {
          const xk = xs[k];
          const yk = ys[k];
          const cross = (xj - xi) * (yk - yi) - (yj - yi) * (xk - xi);
          if (cross === 0) continue;
          const sign = cross > 0 ? 1 : -1;
          for (let d = 0; d < n; d++) {
            if (d === i || d === j || d === k) continue;
            const xd = xs[d];
            const yd = ys[d];
            const ax = xi - xd;
            const ay = yi - yd;
            const az = ax * ax + ay * ay;
            const bx = xj - xd;
            const by = yj - yd;
            const bz = bx * bx + by * by;
            const cx = xk - xd;
            const cy = yk - yd;
            const cz = cx * cx + cy * cy;
            const det = ax * (by * cz - bz * cy) - ay * (bx * cz - bz * cx) + az * (bx * cy - by * cx);
            if (det * sign >= 0) killed++;
          }
        }
      }
    }
    output.push((killed / total).toFixed(10));
  }
}

solve();
console.log(output.join('\n'));
