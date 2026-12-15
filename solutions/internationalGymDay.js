const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

function solve() {
  if (input.length === 0 || input[0] === '') return;
  const T = parseInt(input[ptr++], 10);
  const out = [];
  for (let t = 0; t < T; t++) {
    const D = parseInt(input[ptr++], 10);
    const X = parseInt(input[ptr++], 10);
    const Y = parseInt(input[ptr++], 10);
    let ans = -1;
    for (let k = 0; k <= Y; k++) {
      const remPct = Math.max(0, 100 - k * D);
      if (100 * (Y - k) >= X * remPct) {
        ans = k;
        break;
      }
    }
    out.push(String(ans));
  }
  console.log(out.join('\n'));
}

solve();
