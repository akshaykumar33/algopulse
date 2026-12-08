const fs = require('fs');
const toks = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

function solve() {
  if (!toks[0]) return;
  const T = parseInt(toks[ptr++], 10);
  const out = [];
  for (let tc = 0; tc < T; tc++) {
    const n = parseInt(toks[ptr++], 10);
    const m = parseInt(toks[ptr++], 10);
    const arr = [];
    for (let i = 0; i < n; i++) {
      const s = toks[ptr++];
      let ones = 0;
      let inv = 0;
      for (let j = 0; j < m; j++) {
        if (s[j] === '1') ones++;
        else inv += ones;
      }
      arr.push({ ones, zeros: m - ones, inv });
    }
    arr.sort((a, b) => a.ones - b.ones);
    let totalInv = 0;
    let totalOnes = 0;
    for (let i = 0; i < n; i++) {
      totalInv += arr[i].inv + totalOnes * arr[i].zeros;
      totalOnes += arr[i].ones;
    }
    out.push(totalInv);
  }
  console.log(out.join('\n'));
}

solve();
