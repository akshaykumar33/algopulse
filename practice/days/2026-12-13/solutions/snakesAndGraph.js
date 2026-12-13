const fs = require('fs');
const raw = fs.readFileSync(0, 'utf-8').trim();
const tokens = raw ? raw.split(/\s+/) : [];
let ptr = 0;

function find(parent, x) {
  while (parent[x] !== x) {
    parent[x] = parent[parent[x]];
    x = parent[x];
  }
  return x;
}

function solve() {
  if (ptr >= tokens.length) return;
  const T = parseInt(tokens[ptr++], 10);
  const out = [];
  for (let tc = 0; tc < T; tc++) {
    const n = parseInt(tokens[ptr++], 10);
    const m = parseInt(tokens[ptr++], 10);
    const eu = new Int32Array(m);
    const ev = new Int32Array(m);
    const deg = new Int32Array(n + 1);
    for (let i = 0; i < m; i++) {
      const u = parseInt(tokens[ptr++], 10);
      const v = parseInt(tokens[ptr++], 10);
      eu[i] = u;
      ev[i] = v;
      deg[u]++;
      deg[v]++;
    }

    const head = new Int32Array(n + 1);
    head.fill(-1);
    const nxt = new Int32Array(m);
    for (let i = 0; i < m; i++) {
      const du = deg[eu[i]];
      const dv = deg[ev[i]];
      const w = (du < dv ? du : dv) - 1;
      nxt[i] = head[w];
      head[w] = i;
    }

    const parent = new Int32Array(n + 1);
    const sz = new Int32Array(n + 1);
    for (let i = 1; i <= n; i++) {
      parent[i] = i;
      sz[i] = 1;
    }
    let comps = n;
    const ans = new Int32Array(n);
    for (let d = n - 1; d >= 0; d--) {
      for (let e = head[d]; e !== -1; e = nxt[e]) {
        let ru = find(parent, eu[e]);
        let rv = find(parent, ev[e]);
        if (ru !== rv) {
          if (sz[ru] < sz[rv]) {
            const tmp = ru;
            ru = rv;
            rv = tmp;
          }
          parent[rv] = ru;
          sz[ru] += sz[rv];
          comps--;
        }
      }
      ans[d] = comps - 1;
    }

    out.push(ans.join(' '));
  }
  console.log(out.join('\n'));
}

solve();
