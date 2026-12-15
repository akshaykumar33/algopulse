const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

function solve() {
  if (input.length === 0 || input[0] === '') return;
  const T = parseInt(input[ptr++], 10);
  const out = [];
  for (let t = 0; t < T; t++) {
    const n = parseInt(input[ptr++], 10);
    const w = new Int32Array(n);
    for (let i = 0; i < n; i++) {
      w[i] = parseInt(input[ptr++], 10);
    }
    w.sort();
    let ans = 0;
    for (let i = 0; i < n; i++) {
      const cur = (n - i) * w[i];
      if (cur > ans) ans = cur;
    }
    out.push(String(ans));
  }
  console.log(out.join('\n'));
}

solve();
