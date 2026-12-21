const fs = require('fs');
const input = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;

function countWays(m, ux, uy, vx, vy) {
  let minx = 0;
  let maxx = 0;
  if (ux < minx) minx = ux;
  if (ux > maxx) maxx = ux;
  if (vx < minx) minx = vx;
  if (vx > maxx) maxx = vx;
  let miny = 0;
  let maxy = 0;
  if (uy < miny) miny = uy;
  if (uy > maxy) maxy = uy;
  if (vy < miny) miny = vy;
  if (vy > maxy) maxy = vy;
  const wx = m + 1 - (maxx - minx);
  const wy = m + 1 - (maxy - miny);
  if (wx <= 0 || wy <= 0) return 0;
  return wx * wy;
}

const out = [];

function solve() {
  const T = Number(input[ptr++]);
  for (let tc = 1; tc <= T; tc++) {
    const m = Number(input[ptr++]);
    const k = Number(input[ptr++]);
    const cache = new Map();
    out.push('Case #' + tc + ':');
    for (let qi = 0; qi < k; qi++) {
      const xa = Number(input[ptr++]);
      const ya = Number(input[ptr++]);
      const xb = Number(input[ptr++]);
      const yb = Number(input[ptr++]);
      const xc = Number(input[ptr++]);
      const yc = Number(input[ptr++]);
      const ux0 = xb - xa;
      const uy0 = yb - ya;
      const vx0 = xc - xa;
      const vy0 = yc - ya;
      const l1 = ux0 * ux0 + uy0 * uy0;
      const l2 = vx0 * vx0 + vy0 * vy0;
      const dx = xc - xb;
      const dy = yc - yb;
      const l3 = dx * dx + dy * dy;
      const dot = ux0 * vx0 + uy0 * vy0;
      const area2 = Math.abs(ux0 * vy0 - uy0 * vx0);
      let vecs = cache.get(l1);
      if (vecs === undefined) {
        vecs = [];
        const lim = Math.min(m, Math.floor(Math.sqrt(l1)));
        for (let x = -lim; x <= lim; x++) {
          const rem = l1 - x * x;
          if (rem < 0) continue;
          const y = Math.round(Math.sqrt(rem));
          if (y * y === rem && y <= m) {
            vecs.push(x, y);
            if (y !== 0) vecs.push(x, -y);
          }
        }
        cache.set(l1, vecs);
      }
      let ans = 0;
      for (let i = 0; i < vecs.length; i += 2) {
        const ux = vecs[i];
        const uy = vecs[i + 1];
        const numX1 = ux * dot - uy * area2;
        const numY1 = uy * dot + ux * area2;
        if (numX1 % l1 === 0 && numY1 % l1 === 0) {
          ans += countWays(m, ux, uy, numX1 / l1, numY1 / l1);
        }
        const numX2 = ux * dot + uy * area2;
        const numY2 = uy * dot - ux * area2;
        if (numX2 % l1 === 0 && numY2 % l1 === 0) {
          ans += countWays(m, ux, uy, numX2 / l1, numY2 / l1);
        }
      }
      if (l1 === l2 || l2 === l3 || l1 === l3) ans /= 2;
      out.push(ans);
    }
    if (tc < T) out.push('');
  }
  console.log(out.join('\n'));
}

solve();
