const fs = require('fs');
const toks = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

function solve() {
  if (!toks[0]) return;
  const n = parseInt(toks[ptr++], 10);
  const k = parseInt(toks[ptr++], 10);
  const buckets = Array.from({ length: 200001 }, () => []);
  for (let i = 0; i < n; i++) {
    let x = parseInt(toks[ptr++], 10);
    let steps = 0;
    while (true) {
      buckets[x].push(steps);
      if (x === 0) break;
      x >>= 1;
      steps++;
    }
  }
  let ans = 1e9;
  for (let v = 0; v <= 200000; v++) {
    const b = buckets[v];
    if (b.length >= k) {
      b.sort((x, y) => x - y);
      let s = 0;
      for (let i = 0; i < k; i++) s += b[i];
      if (s < ans) ans = s;
    }
  }
  console.log(ans);
}

solve();
