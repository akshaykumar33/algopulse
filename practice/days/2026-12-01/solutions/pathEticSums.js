const fs = require('fs');
const tokens = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

function solve() {
  if (!tokens[0]) return;
  const T = parseInt(tokens[ptr++], 10);
  const out = [];
  for (let tc = 0; tc < T; tc++) {
    const n = parseInt(tokens[ptr++], 10);
    const adj = Array.from({ length: n + 1 }, () => []);
    for (let i = 0; i < n - 1; i++) {
      const u = parseInt(tokens[ptr++], 10);
      const v = parseInt(tokens[ptr++], 10);
      adj[u].push(v);
      adj[v].push(u);
    }
    const ans = new Int32Array(n + 1);
    const q = new Int32Array(n);
    let head = 0;
    let tail = 0;
    ans[1] = 1;
    q[tail++] = 1;
    while (head < tail) {
      const u = q[head++];
      const nextVal = ans[u] === 1 ? 2 : 1;
      const nb = adj[u];
      for (let i = 0; i < nb.length; i++) {
        const v = nb[i];
        if (ans[v] === 0) {
          ans[v] = nextVal;
          q[tail++] = v;
        }
      }
    }
    const line = [];
    for (let i = 1; i <= n; i++) line.push(ans[i]);
    out.push(line.join(' '));
  }
  console.log(out.join('\n'));
}

solve();
