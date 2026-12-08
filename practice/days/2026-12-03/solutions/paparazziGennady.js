const fs = require('fs');

const tokens = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

function solve() {
  if (ptr >= tokens.length || tokens[0] === '') return;
  const t = parseInt(tokens[ptr++], 10);
  const sx = new Int32Array(500005);
  const sy = new Int32Array(500005);
  const out = [];

  for (let tc = 0; tc < t; tc++) {
    const n = parseInt(tokens[ptr++], 10);
    let top = 0;
    let ans = 1;
    for (let i = 1; i <= n; i++) {
      const h = parseInt(tokens[ptr++], 10);
      while (top >= 2) {
        const ax = sx[top - 2];
        const ay = sy[top - 2];
        const bx = sx[top - 1];
        const by = sy[top - 1];
        if ((by - ay) * (i - bx) <= (h - by) * (bx - ax)) {
          top--;
        } else {
          break;
        }
      }
      sx[top] = i;
      sy[top] = h;
      top++;
      if (top >= 2) {
        const d = sx[top - 1] - sx[top - 2];
        if (d > ans) ans = d;
      }
    }
    out.push(ans);
  }
  console.log(out.join('\n'));
}

solve();
