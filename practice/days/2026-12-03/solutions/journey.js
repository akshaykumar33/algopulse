const fs = require('fs');
const toks = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

function solve() {
  if (!toks[0]) return;
  const n = parseInt(toks[ptr++], 10);
  const adj = Array.from({ length: n + 1 }, () => []);
  for (let i = 0; i < n - 1; i++) {
    const u = parseInt(toks[ptr++], 10);
    const v = parseInt(toks[ptr++], 10);
    adj[u].push(v);
    adj[v].push(u);
  }
  const parent = new Int32Array(n + 1);
  const order = new Int32Array(n);
  let head = 0;
  let tail = 0;
  order[tail++] = 1;
  while (head < tail) {
    const u = order[head++];
    for (const v of adj[u]) {
      if (v !== parent[u]) {
        parent[v] = u;
        order[tail++] = v;
      }
    }
  }
  const dp = new Float64Array(n + 1);
  for (let i = n - 1; i >= 0; i--) {
    const u = order[i];
    let sum = 0;
    let deg = 0;
    for (const v of adj[u]) {
      if (v !== parent[u]) {
        sum += 1 + dp[v];
        deg++;
      }
    }
    if (deg > 0) dp[u] = sum / deg;
  }
  console.log(dp[1].toFixed(15));
}

solve();
