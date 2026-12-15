const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

function solve() {
  if (input.length === 0 || input[0] === '') return;
  const T = parseInt(input[ptr++], 10);
  const out = [];
  for (let t = 0; t < T; t++) {
    const n = parseInt(input[ptr++], 10);
    const diff = new Int32Array(n + 2);
    let add = 0;
    let ans = 0;
    for (let i = 0; i < n; i++) {
      const a = parseInt(input[ptr++], 10);
      add += diff[i];
      const cur = a + add;
      const rem = n - 1 - i;
      const x = cur < rem ? cur : rem;
      ans += x;
      if (x > 0) {
        diff[i + 1] += 1;
        diff[i + 1 + x] -= 1;
      }
    }
    out.push(String(ans));
  }
  console.log(out.join('\n'));
}

solve();
