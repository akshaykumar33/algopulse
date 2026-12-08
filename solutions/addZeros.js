const fs = require('fs');
const toks = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

function solve() {
  if (!toks[0]) return;
  const T = parseInt(toks[ptr++], 10);
  const out = [];
  for (let t = 0; t < T; t++) {
    const n = parseInt(toks[ptr++], 10);
    const adj = new Map();
    for (let i = 0; i < n; i++) {
      const a = BigInt(toks[ptr++]);
      if (i > 0) {
        const u = a + BigInt(i);
        const v = u + BigInt(i);
        let list = adj.get(u);
        if (!list) {
          list = [];
          adj.set(u, list);
        }
        list.push(v);
      }
    }
    const start = BigInt(n);
    const vis = new Set([start]);
    const q = [start];
    let ans = start;
    for (let h = 0; h < q.length; h++) {
      const cur = q[h];
      if (cur > ans) ans = cur;
      const nxt = adj.get(cur);
      if (nxt) {
        for (const v of nxt) {
          if (!vis.has(v)) {
            vis.add(v);
            q.push(v);
          }
        }
      }
    }
    out.push(ans.toString());
  }
  console.log(out.join('\n'));
}

solve();
