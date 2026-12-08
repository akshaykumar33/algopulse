const fs = require('fs');

function solve() {
  const tokens = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
  let ptr = 0;
  const t = parseInt(tokens[ptr++], 10);
  const out = [];
  for (let tc = 0; tc < t; tc++) {
    const n = parseInt(tokens[ptr++], 10);
    const x = parseInt(tokens[ptr++], 10);
    let ans = 0;
    const maxA = Math.min(n, x - 2);
    for (let a = 1; a <= maxA; a++) {
      const maxB = Math.min(Math.floor((n - a) / (a + 1)), x - a - 1);
      for (let b = 1; b <= maxB; b++) {
        const maxC = Math.min(Math.floor((n - a * b) / (a + b)), x - a - b);
        if (maxC >= 1) ans += maxC;
      }
    }
    out.push(ans);
  }
  console.log(out.join('\n'));
}

solve();
