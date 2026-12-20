const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;

function isSq(x) {
  const r = Math.floor(Math.sqrt(x));
  return r * r === x || (r + 1) * (r + 1) === x;
}

function solve() {
  const T = Number(data[ptr++]);
  const out = [];
  for (let t = 0; t < T; t++) {
    const n = Number(data[ptr++]);
    const sq = new Uint8Array(n + 1);
    for (let i = 1; i <= n; i++) {
      sq[i] = isSq(Number(data[ptr++])) ? 1 : 0;
    }
    const head = new Int32Array(n + 1).fill(-1);
    const to = new Int32Array(2 * n);
    const next = new Int32Array(2 * n);
    let ec = 0;
    for (let i = 0; i < n - 1; i++) {
      const u = Number(data[ptr++]);
      const v = Number(data[ptr++]);
      to[ec] = v;
      next[ec] = head[u];
      head[u] = ec++;
      to[ec] = u;
      next[ec] = head[v];
      head[v] = ec++;
    }
    const parent = new Int32Array(n + 1);
    const order = new Int32Array(n);
    let ot = 0;
    order[ot++] = 1;
    parent[1] = -1;
    for (let i = 0; i < ot; i++) {
      const u = order[i];
      for (let e = head[u]; e !== -1; e = next[e]) {
        const v = to[e];
        if (v !== parent[u]) {
          parent[v] = u;
          order[ot++] = v;
        }
      }
    }
    const sub = new Int32Array(n + 1);
    for (let i = n - 1; i >= 0; i--) {
      const u = order[i];
      let s = 1;
      for (let e = head[u]; e !== -1; e = next[e]) {
        const v = to[e];
        if (v !== parent[u]) s += sub[v];
      }
      sub[u] = s;
    }
    let ans = 0;
    for (let u = 1; u <= n; u++) {
      if (sq[u] === 0) continue;
      let s1 = 1;
      let s2 = 0;
      let s3 = 0;
      for (let e = head[u]; e !== -1; e = next[e]) {
        const v = to[e];
        const sz = v === parent[u] ? n - sub[u] : sub[v];
        s3 += s2 * sz;
        s2 += s1 * sz;
        s1 += sz;
      }
      ans += s3;
    }
    out.push(ans);
  }
  console.log(out.join('\n'));
}

solve();
