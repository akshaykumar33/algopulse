const fs = require('fs');
const toks = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

function solve() {
  if (!toks[0]) return;
  const n = parseInt(toks[ptr++], 10);
  const L = [];
  const R = [];
  const out = [];
  for (let i = 0; i < n; i++) {
    const tp = parseInt(toks[ptr++], 10);
    const x = parseInt(toks[ptr++], 10);
    const y = parseInt(toks[ptr++], 10);
    if (tp === 1) {
      L.push(x);
      R.push(y);
    } else {
      const a = x - 1;
      const b = y - 1;
      const m = L.length;
      const vis = new Uint8Array(m);
      const q = [a];
      vis[a] = 1;
      let ok = false;
      for (let h = 0; h < q.length; h++) {
        const u = q[h];
        if (u === b) {
          ok = true;
          break;
        }
        for (let v = 0; v < m; v++) {
          if (!vis[v] && ((L[v] < L[u] && L[u] < R[v]) || (L[v] < R[u] && R[u] < R[v]))) {
            vis[v] = 1;
            q.push(v);
          }
        }
      }
      out.push(ok ? 'YES' : 'NO');
    }
  }
  console.log(out.join('\n'));
}

solve();
