'use strict';

const fs = require('fs');

function isRight(x1, y1, x2, y2, x3, y3) {
  const a = (x1 - x2) * (x1 - x2) + (y1 - y2) * (y1 - y2);
  const b = (x2 - x3) * (x2 - x3) + (y2 - y3) * (y2 - y3);
  const c = (x3 - x1) * (x3 - x1) + (y3 - y1) * (y3 - y1);
  if (a === 0 || b === 0 || c === 0) return false;
  return a + b === c || a + c === b || b + c === a;
}

function solve() {
  const tokens = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
  if (!tokens[0]) return;
  const pts = [
    [Number(tokens[0]), Number(tokens[1])],
    [Number(tokens[2]), Number(tokens[3])],
    [Number(tokens[4]), Number(tokens[5])]
  ];
  if (isRight(pts[0][0], pts[0][1], pts[1][0], pts[1][1], pts[2][0], pts[2][1])) {
    process.stdout.write('RIGHT\n');
    return;
  }
  const dx = [1, -1, 0, 0];
  const dy = [0, 0, 1, -1];
  for (let i = 0; i < 3; i++) {
    for (let d = 0; d < 4; d++) {
      pts[i][0] += dx[d];
      pts[i][1] += dy[d];
      const ok = isRight(pts[0][0], pts[0][1], pts[1][0], pts[1][1], pts[2][0], pts[2][1]);
      pts[i][0] -= dx[d];
      pts[i][1] -= dy[d];
      if (ok) {
        process.stdout.write('ALMOST\n');
        return;
      }
    }
  }
  process.stdout.write('NEITHER\n');
}

solve();
