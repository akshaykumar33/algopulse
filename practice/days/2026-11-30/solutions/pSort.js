const fs = require('fs');

function solve() {
  const tokens = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
  if (!tokens || tokens.length === 0 || tokens[0] === '') return;
  let ptr = 0;
  const n = parseInt(tokens[ptr++], 10);
  const p = new Int32Array(n);
  for (let i = 0; i < n; i++) {
    p[i] = parseInt(tokens[ptr++], 10) - 1;
  }
  const d = new Int32Array(n);
  for (let i = 0; i < n; i++) {
    d[i] = parseInt(tokens[ptr++], 10);
  }

  const parent = new Int32Array(n);
  for (let i = 0; i < n; i++) parent[i] = i;

  function find(i) {
    let root = i;
    while (root !== parent[root]) root = parent[root];
    let curr = i;
    while (curr !== root) {
      const nxt = parent[curr];
      parent[curr] = root;
      curr = nxt;
    }
    return root;
  }

  function union(i, j) {
    const rootI = find(i);
    const rootJ = find(j);
    if (rootI !== rootJ) {
      parent[rootI] = rootJ;
    }
  }

  for (let i = 0; i < n; i++) {
    if (i - d[i] >= 0) union(i, i - d[i]);
    if (i + d[i] < n) union(i, i + d[i]);
  }

  for (let i = 0; i < n; i++) {
    if (find(i) !== find(p[i])) {
      console.log('NO');
      return;
    }
  }

  console.log('YES');
}

solve();
