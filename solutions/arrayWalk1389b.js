const fs = require('fs');
const toks = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

function solve() {
  if (!toks[0]) return;
  const T = parseInt(toks[ptr++], 10);
  const out = [];
  for (let tc = 0; tc < T; tc++) {
    const n = parseInt(toks[ptr++], 10);
    const k = parseInt(toks[ptr++], 10);
    const z = parseInt(toks[ptr++], 10);
    const a = new Int32Array(n);
    const pref = new Int32Array(n);
    for (let i = 0; i < n; i++) {
      a[i] = parseInt(toks[ptr++], 10);
      pref[i] = (i > 0 ? pref[i - 1] : 0) + a[i];
    }
    let ans = pref[k];
    for (let l = 1; l <= z; l++) {
      const end = k - 2 * l;
      if (end < 0) break;
      let mxPair = 0;
      for (let i = 0; i <= end && i + 1 < n; i++) {
        const s = a[i] + a[i + 1];
        if (s > mxPair) mxPair = s;
      }
      const cand = pref[end] + l * mxPair;
      if (cand > ans) ans = cand;
    }
    out.push(ans);
  }
  console.log(out.join('\n'));
}

solve();
