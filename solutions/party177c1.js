const fs = require('fs');
const toks = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

function solve() {
  if (!toks[0]) return;
  const n = parseInt(toks[ptr++], 10);
  const k = parseInt(toks[ptr++], 10);
  const parent = new Int32Array(n + 1);
  const sz = new Int32Array(n + 1);
  const bad = new Uint8Array(n + 1);
  for (let i = 1; i <= n; i++) {
    parent[i] = i;
    sz[i] = 1;
  }
  const find = (x) => {
    while (parent[x] !== x) {
      parent[x] = parent[parent[x]];
      x = parent[x];
    }
    return x;
  };
  for (let i = 0; i < k; i++) {
    let u = find(parseInt(toks[ptr++], 10));
    let v = find(parseInt(toks[ptr++], 10));
    if (u !== v) {
      if (sz[u] < sz[v]) {
        const t = u;
        u = v;
        v = t;
      }
      parent[v] = u;
      sz[u] += sz[v];
    }
  }
  const m = parseInt(toks[ptr++], 10);
  for (let i = 0; i < m; i++) {
    const u = find(parseInt(toks[ptr++], 10));
    const v = find(parseInt(toks[ptr++], 10));
    if (u === v) bad[u] = 1;
  }
  let ans = 0;
  for (let i = 1; i <= n; i++) {
    if (parent[i] === i && !bad[i] && sz[i] > ans) ans = sz[i];
  }
  console.log(ans);
}

solve();
