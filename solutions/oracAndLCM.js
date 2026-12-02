const fs = require('fs');

function solve() {
  const toks = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
  if (toks.length < 2) return;
  let idx = 0;
  const n = parseInt(toks[idx++], 10);
  const arr = new Int32Array(n);
  for (let i = 0; i < n; i++) arr[i] = parseInt(toks[idx++], 10);

  const pMap = new Map();
  for (let i = 0; i < n; i++) {
    let cur = arr[i];
    for (let d = 2; d * d <= cur; d++) {
      if (cur % d === 0) {
        let e = 0;
        while (cur % d === 0) {
          e++;
          cur /= d;
        }
        if (!pMap.has(d)) pMap.set(d, []);
        pMap.get(d).push(e);
      }
    }
    if (cur > 1) {
      if (!pMap.has(cur)) pMap.set(cur, []);
      pMap.get(cur).push(1);
    }
  }

  let ans = 1n;
  for (const [p, exps] of pMap.entries()) {
    if (exps.length < n - 1) continue;
    exps.sort((x, y) => x - y);
    const k = exps.length === n ? exps[1] : exps[0];
    for (let i = 0; i < k; i++) ans *= BigInt(p);
  }
  console.log(ans.toString());
}

solve();
