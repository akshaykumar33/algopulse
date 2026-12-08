const fs = require('fs');
const toks = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

function solve() {
  if (!toks[0]) return;
  const T = parseInt(toks[ptr++], 10);
  const out = [];
  for (let t = 0; t < T; t++) {
    const n = parseInt(toks[ptr++], 10);
    const q = parseInt(toks[ptr++], 10);
    const a = new Int32Array(n + 1);
    const idxMap = new Map();
    const sorted = new Int32Array(n);
    for (let i = 1; i <= n; i++) {
      const v = parseInt(toks[ptr++], 10);
      a[i] = v;
      idxMap.set(v, i);
      sorted[i - 1] = v;
    }
    sorted.sort();
    const rankMap = new Map();
    for (let i = 0; i < n; i++) rankMap.set(sorted[i], i);
    for (let qi = 0; qi < q; qi++) {
      const x = parseInt(toks[ptr++], 10);
      const pos = idxMap.get(x);
      const rank = rankMap.get(x);
      const greater = n - 1 - rank;
      let lo = 1;
      let hi = n;
      let goodL = 0;
      let badL = 0;
      let goodH = 0;
      let badH = 0;
      while (lo <= hi) {
        const mid = (lo + hi) >> 1;
        if (mid === pos) break;
        if (mid < pos) {
          if (a[mid] < x) goodL++;
          else badL++;
          lo = mid + 1;
        } else {
          if (a[mid] > x) goodH++;
          else badH++;
          hi = mid - 1;
        }
      }
      if (goodL + badL > rank || goodH + badH > greater) out.push(-1);
      else out.push(badL > badH ? badL : badH);
    }
  }
  console.log(out.join('\n'));
}

solve();
