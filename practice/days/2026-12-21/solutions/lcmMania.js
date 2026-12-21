const fs = require('fs');
const input = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;

const out = [];

function solve() {
  const T = Number(input[ptr++]);
  for (let tc = 0; tc < T; tc++) {
    const n = Number(input[ptr++]);
    if ((n & (n - 1)) === 0) {
      out.push('-1');
    } else {
      const p = n & -n;
      const m = n / p;
      const q = p * ((m - 1) / 2);
      out.push(p + ' ' + p + ' ' + q);
    }
  }
  console.log(out.join('\n'));
}

solve();
