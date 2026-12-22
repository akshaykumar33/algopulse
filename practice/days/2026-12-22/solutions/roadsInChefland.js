const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;

function solve() {
  if (data.length === 0 || data[0] === '') return;
  const T = parseInt(data[ptr++], 10);
  const out = [];
  for (let tc = 0; tc < T; tc++) {
    const n = parseInt(data[ptr++], 10);
    if ((n & (n - 1)) === 0) {
      out.push(-1);
      continue;
    }
    let ans = 0;
    for (let p = 1; p <= n; p *= 2) {
      const cnt = Math.floor((Math.floor(n / p) + 1) / 2);
      ans += cnt * p;
    }
    out.push(ans - 1);
  }
  console.log(out.join('\n'));
}

solve();
