const fs = require('fs');
const toks = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

function solve() {
  if (!toks[0]) return;
  const T = parseInt(toks[ptr++], 10);
  const out = [];
  for (let t = 0; t < T; t++) {
    const n = parseInt(toks[ptr++], 10);
    const k = parseInt(toks[ptr++], 10);
    const s = toks[ptr++];
    const left = new Int32Array(n);
    const right = new Int32Array(n);
    for (let i = 0; i < n; i++) {
      if (s[i] === '1') left[i] = 1 + (i > 0 ? left[i - 1] : 0);
    }
    for (let i = n - 1; i >= 0; i--) {
      if (s[i] === '1') right[i] = 1 + (i + 1 < n ? right[i + 1] : 0);
    }
    let ans = 0;
    for (let i = 0; i + k <= n; i++) {
      const cur = (i > 0 ? left[i - 1] : 0) + k + (i + k < n ? right[i + k] : 0);
      if (cur > ans) ans = cur;
    }
    out.push(ans);
  }
  console.log(out.join('\n'));
}

solve();
