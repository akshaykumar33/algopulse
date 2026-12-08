const fs = require('fs');
const toks = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

function solve() {
  if (!toks[0]) return;
  const T = parseInt(toks[ptr++], 10);
  const out = [];
  for (let t = 0; t < T; t++) {
    const n = parseInt(toks[ptr++], 10);
    const deg = new Int32Array(n + 1);
    const adj = Array.from({ length: n + 1 }, () => []);
    for (let i = 0; i < n - 1; i++) {
      const u = parseInt(toks[ptr++], 10);
      const v = parseInt(toks[ptr++], 10);
      deg[u]++;
      deg[v]++;
      adj[u].push([v, i]);
      adj[v].push([u, i]);
    }
    let bad = false;
    let start = 1;
    for (let i = 1; i <= n; i++) {
      if (deg[i] > 2) {
        bad = true;
        break;
      }
      if (deg[i] === 1) start = i;
    }
    if (bad) {
      out.push('-1');
      continue;
    }
    const ans = new Int32Array(n - 1);
    let prev = -1;
    let cur = start;
    let w = 2;
    for (let step = 0; step < n - 1; step++) {
      const edges = adj[cur];
      for (let i = 0; i < edges.length; i++) {
        const nxt = edges[i][0];
        if (nxt !== prev) {
          ans[edges[i][1]] = w;
          w = w === 2 ? 3 : 2;
          prev = cur;
          cur = nxt;
          break;
        }
      }
    }
    out.push(ans.join(' '));
  }
  console.log(out.join('\n'));
}

solve();
