const fs = require('fs');
const input = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;

const out = [];

function solve() {
  const T = Number(input[ptr++]);
  for (let tc = 0; tc < T; tc++) {
    const n = Number(input[ptr++]);
    const col = new Int32Array(n + 1);
    for (let i = 0; i < n; i++) {
      const x = Number(input[ptr++]);
      const y = Number(input[ptr++]);
      col[x] = y;
    }
    let blocked = false;
    const c1 = col[1];
    let ok = true;
    for (let r = 1; r <= c1; r++) {
      if (col[r] !== c1 - r + 1) {
        ok = false;
        break;
      }
    }
    if (ok) blocked = true;
    if (!blocked) {
      const r0 = col[n];
      ok = true;
      for (let r = r0; r <= n; r++) {
        if (col[r] !== n - (r - r0)) {
          ok = false;
          break;
        }
      }
      if (ok) blocked = true;
    }
    out.push(blocked ? 'NO' : 'YES');
  }
  console.log(out.join('\n'));
}

solve();
