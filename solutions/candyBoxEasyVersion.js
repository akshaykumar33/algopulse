const fs = require('fs');
const toks = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

function solve() {
  if (!toks[0]) return;
  const T = parseInt(toks[ptr++], 10);
  const out = [];
  for (let t = 0; t < T; t++) {
    const n = parseInt(toks[ptr++], 10);
    const cnt = new Int32Array(n + 1);
    for (let i = 0; i < n; i++) cnt[parseInt(toks[ptr++], 10)]++;
    const vals = [];
    for (let i = 1; i <= n; i++) if (cnt[i] > 0) vals.push(cnt[i]);
    vals.sort((a, b) => b - a);
    let prev = 1e9;
    let ans = 0;
    for (let i = 0; i < vals.length; i++) {
      const take = vals[i] < prev - 1 ? vals[i] : prev - 1;
      if (take <= 0) break;
      ans += take;
      prev = take;
    }
    out.push(ans);
  }
  console.log(out.join('\n'));
}

solve();
