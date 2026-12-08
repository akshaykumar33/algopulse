const fs = require('fs');
const toks = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

function solve() {
  if (!toks[0]) return;
  const T = parseInt(toks[ptr++], 10);
  const out = [];
  for (let t = 0; t < T; t++) {
    const n = parseInt(toks[ptr++], 10);
    const m = parseInt(toks[ptr++], 10);
    const d = parseInt(toks[ptr++], 10);
    const pos = new Int32Array(n + 1);
    for (let i = 1; i <= n; i++) pos[parseInt(toks[ptr++], 10)] = i;
    const a = new Int32Array(m);
    for (let i = 0; i < m; i++) a[i] = parseInt(toks[ptr++], 10);
    let ans = 1e9;
    for (let i = 0; i + 1 < m; i++) {
      const p1 = pos[a[i]];
      const p2 = pos[a[i + 1]];
      if (p2 < p1 || p2 > p1 + d) {
        ans = 0;
        break;
      }
      const gap = p2 - p1;
      if (gap < ans) ans = gap;
      if (d + 1 < n) {
        const push = p1 + d + 1 - p2;
        if (push < ans) ans = push;
      }
    }
    out.push(ans);
  }
  console.log(out.join('\n'));
}

solve();
