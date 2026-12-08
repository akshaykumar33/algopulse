const fs = require('fs');
const toks = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

function isCheckmate(xk, yk, x1, y1, x2, y2) {
  if (x1 === xk && y1 === yk) return false;
  if (x2 === xk && y2 === yk) return false;
  if (x1 === x2 && y1 === y2) return false;
  const atk = (kx, ky, r1x, r1y, r2x, r2y) => {
    let c1 = false, c2 = false;
    if (r1x !== kx || r1y !== ky) {
      if (r1x === kx && !(r2x === kx && ((r1y < r2y && r2y < ky) || (ky < r2y && r2y < r1y)))) c1 = true;
      if (r1y === ky && !(r2y === ky && ((r1x < r2x && r2x < kx) || (kx < r2x && r2x < r1x)))) c1 = true;
    }
    if (r2x !== kx || r2y !== ky) {
      if (r2x === kx && !(r1x === kx && ((r2y < r1y && r1y < ky) || (ky < r1y && r1y < r2y)))) c2 = true;
      if (r2y === ky && !(r1y === ky && ((r2x < r1x && r1x < kx) || (kx < r1x && r1x < r2x)))) c2 = true;
    }
    return c1 || c2;
  };
  if (!atk(xk, yk, x1, y1, x2, y2)) return false;
  for (let dx = -1; dx <= 1; dx++) {
    for (let dy = -1; dy <= 1; dy++) {
      if (dx === 0 && dy === 0) continue;
      const nx = xk + dx;
      const ny = yk + dy;
      if (nx < 1 || nx > 8 || ny < 1 || ny > 8) continue;
      if (!atk(nx, ny, x1, y1, x2, y2)) return false;
    }
  }
  return true;
}

function solve() {
  if (!toks[0]) return;
  const T = parseInt(toks[ptr++], 10);
  const out = [];
  for (let tc = 0; tc < T; tc++) {
    const xk = parseInt(toks[ptr++], 10), yk = parseInt(toks[ptr++], 10);
    const x1 = parseInt(toks[ptr++], 10), y1 = parseInt(toks[ptr++], 10);
    const x2 = parseInt(toks[ptr++], 10), y2 = parseInt(toks[ptr++], 10);
    if (xk > 1 && xk < 8 && yk > 1 && yk < 8) {
      out.push('NO');
      continue;
    }
    let ok = false;
    for (let d = 1; d <= 8 && !ok; d++) {
      if (d !== x1 && !(y1 === y2 && ((x1 < x2 && x2 <= d) || (d <= x2 && x2 < x1))) && !(y1 === yk && ((x1 < xk && xk <= d) || (d <= xk && xk < x1)))) {
        if (isCheckmate(xk, yk, d, y1, x2, y2)) ok = true;
      }
      if (!ok && d !== y1 && !(x1 === x2 && ((y1 < y2 && y2 <= d) || (d <= y2 && y2 < y1))) && !(x1 === xk && ((y1 < yk && yk <= d) || (d <= yk && yk < y1)))) {
        if (isCheckmate(xk, yk, x1, d, x2, y2)) ok = true;
      }
      if (!ok && d !== x2 && !(y2 === y1 && ((x2 < x1 && x1 <= d) || (d <= x1 && x1 < x2))) && !(y2 === yk && ((x2 < xk && xk <= d) || (d <= xk && xk < x2)))) {
        if (isCheckmate(xk, yk, x1, y1, d, y2)) ok = true;
      }
      if (!ok && d !== y2 && !(x2 === x1 && ((y2 < y1 && y1 <= d) || (d <= y1 && y1 < y2))) && !(x2 === xk && ((y2 < yk && yk <= d) || (d <= yk && yk < y2)))) {
        if (isCheckmate(xk, yk, x1, y1, x2, d)) ok = true;
      }
    }
    out.push(ok ? 'YES' : 'NO');
  }
  console.log(out.join('\n'));
}

solve();
