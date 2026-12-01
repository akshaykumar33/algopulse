const fs = require('fs');

function solve() {
  const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
  if (!input || input.length < 3) return;
  let ptr = 0;
  const n = parseInt(input[ptr++], 10);
  const r1 = parseInt(input[ptr++], 10);
  const r2 = parseInt(input[ptr++], 10);

  const adj = Array.from({ length: n + 1 }, () => []);
  for (let i = 1; i <= n; i++) {
    if (i === r1) continue;
    const p = parseInt(input[ptr++], 10);
    adj[i].push(p);
    adj[p].push(i);
  }

  const parent = new Int32Array(n + 1);
  const q = [r2];
  let head = 0;
  parent[r2] = -1;

  while (head < q.length) {
    const u = q[head++];
    for (let i = 0; i < adj[u].length; i++) {
      const v = adj[u][i];
      if (parent[v] === 0 && v !== r2) {
        parent[v] = u;
        q.push(v);
      }
    }
  }

  const out = [];
  for (let i = 1; i <= n; i++) {
    if (i === r2) continue;
    out.push(parent[i]);
  }
  console.log(out.join(' '));
}

solve();
