const fs = require('fs');

function solve() {
  const tokens = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
  if (!tokens || tokens.length === 0 || tokens[0] === '') return;
  let ptr = 0;

  const n = parseInt(tokens[ptr++], 10);
  const r = parseInt(tokens[ptr++], 10);

  const adj = Array.from({ length: n + 1 }, () => []);
  for (let i = 0; i < n - 1; i++) {
    const u = parseInt(tokens[ptr++], 10);
    const v = parseInt(tokens[ptr++], 10);
    adj[u].push(v);
    adj[v].push(u);
  }

  const parent = new Array(n + 1).fill(0);
  const visited = new Array(n + 1).fill(false);
  const stack = [];

  stack.push(r);
  visited[r] = true;

  let head = 0;
  while (head < stack.length) {
    const u = stack[head++];

    for (const v of adj[u]) {
      if (!visited[v]) {
        visited[v] = true;
        parent[v] = u;
        stack.push(v);
      }
    }
  }

  const out = [];
  for (let i = 1; i <= n; i++) {
    if (i === r) continue;
    out.push(parent[i]);
  }

  console.log(out.join(' '));
}

solve();
