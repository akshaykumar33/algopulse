const fs = require('fs');

function solve() {
  const tokens = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
  if (!tokens.length || !tokens[0]) return;
  const a = parseInt(tokens[0], 10);
  const b = parseInt(tokens[1], 10);
  const s = tokens[2];
  const m = s.length;
  const px = new Int32Array(m);
  const py = new Int32Array(m);
  let dx = 0;
  let dy = 0;
  for (let i = 0; i < m; i++) {
    px[i] = dx;
    py[i] = dy;
    const ch = s[i];
    if (ch === 'U') dy++;
    else if (ch === 'D') dy--;
    else if (ch === 'L') dx--;
    else if (ch === 'R') dx++;
  }
  for (let i = 0; i < m; i++) {
    const rx = a - px[i];
    const ry = b - py[i];
    if (dx === 0 && dy === 0) {
      if (rx === 0 && ry === 0) {
        console.log('Yes');
        return;
      }
    } else if (dx === 0) {
      if (rx === 0 && ry % dy === 0 && ry / dy >= 0) {
        console.log('Yes');
        return;
      }
    } else if (dy === 0) {
      if (ry === 0 && rx % dx === 0 && rx / dx >= 0) {
        console.log('Yes');
        return;
      }
    } else {
      if (rx % dx === 0 && ry % dy === 0) {
        const kx = rx / dx;
        const ky = ry / dy;
        if (kx === ky && kx >= 0) {
          console.log('Yes');
          return;
        }
      }
    }
  }
  console.log('No');
}

solve();
