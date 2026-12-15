const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

function solve() {
  if (input.length === 0 || input[0] === '') return;
  const T = parseInt(input[ptr++], 10);
  const cnt = new Int32Array(1440);
  const out = [];
  for (let t = 0; t < T; t++) {
    const n = parseInt(input[ptr++], 10);
    const touched = new Int32Array(2 * n);
    let ans = 0;
    for (let i = 0; i < 2 * n; i++) {
      const x = parseInt(input[ptr++], 10);
      touched[i] = x;
      cnt[x]++;
      if (cnt[x] > ans) ans = cnt[x];
    }
    for (let i = 0; i < 2 * n; i++) {
      cnt[touched[i]] = 0;
    }
    out.push(String(ans));
  }
  console.log(out.join('\n'));
}

solve();
