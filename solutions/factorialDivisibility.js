const fs = require('fs');
const toks = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

function solve() {
  if (!toks[0]) return;
  const n = parseInt(toks[ptr++], 10);
  const x = parseInt(toks[ptr++], 10);
  const cnt = new Int32Array(x + 1);
  for (let i = 0; i < n; i++) {
    const v = parseInt(toks[ptr++], 10);
    if (v < x) cnt[v]++;
  }
  for (let v = 1; v < x; v++) {
    if (cnt[v] % (v + 1) !== 0) {
      console.log('No');
      return;
    }
    cnt[v + 1] += Math.floor(cnt[v] / (v + 1));
  }
  console.log('Yes');
}

solve();
