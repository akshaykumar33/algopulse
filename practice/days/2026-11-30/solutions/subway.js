const fs = require('fs');

function solve() {
  const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
  if (!input || input.length < 1) return;
  let ptr = 0;
  const n = parseInt(input[ptr++], 10);

  const adj = Array.from({ length: n + 1 }, () => []);
  const deg = new Int32Array(n + 1);

  for (let i = 0; i < n; i++) {
    const u = parseInt(input[ptr++], 10);
    const v = parseInt(input[ptr++], 10);
    adj[u].push(v);
    adj[v].push(u);
    deg[u]++;
    deg[v]++;
  }

  const q = [];
  let head = 0;
  for (let i = 1; i <= n; i++) {
    if (deg[i] === 1) {
      q.push(i);
    }
  }

  const inCycle = new Uint8Array(n + 1).fill(1);
  inCycle[0] = 0;

  while (head < q.length) {
    const u = q[head++];
    inCycle[u] = 0;
    for (let i = 0; i < adj[u].length; i++) {
      const v = adj[u][i];
      deg[v]--;
      if (deg[v] === 1) {
        q.push(v);
      }
    }
  }

  const dist = new Int32Array(n + 1).fill(-1);
  const bfsQ = [];
  let bfsHead = 0;

  for (let i = 1; i <= n; i++) {
    if (inCycle[i] === 1) {
      dist[i] = 0;
      bfsQ.push(i);
    }
  }

  while (bfsHead < bfsQ.length) {
    const u = bfsQ[bfsHead++];
    const d = dist[u];
    for (let i = 0; i < adj[u].length; i++) {
      const v = adj[u][i];
      if (dist[v] === -1) {
        dist[v] = d + 1;
        bfsQ.push(v);
      }
    }
  }

  const out = [];
  for (let i = 1; i <= n; i++) {
    out.push(dist[i]);
  }
  console.log(out.join(' '));
}

solve();
