'use strict';

const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let idx = 0;

function solve() {
  const t = Number(data[idx++]);
  const out = [];
  for (let tc = 0; tc < t; tc++) {
    const n = Number(data[idx++]);
    const m = 2 * (n - 1);
    const head = new Int32Array(n + 1);
    head.fill(-1);
    const to = new Int32Array(m);
    const nxt = new Int32Array(m);
    let e = 0;
    for (let i = 0; i < n - 1; i++) {
      const u = Number(data[idx++]);
      const v = Number(data[idx++]);
      to[e] = v;
      nxt[e] = head[u];
      head[u] = e++;
      to[e] = u;
      nxt[e] = head[v];
      head[v] = e++;
    }
    const parent = new Int32Array(n + 1);
    const order = new Int32Array(n);
    let qh = 0;
    let qt = 0;
    order[qt++] = 1;
    parent[1] = -1;
    while (qh < qt) {
      const u = order[qh++];
      for (let ei = head[u]; ei !== -1; ei = nxt[ei]) {
        const v = to[ei];
        if (v !== parent[u]) {
          parent[v] = u;
          order[qt++] = v;
        }
      }
    }
    const leaves = new Float64Array(n + 1);
    for (let i = n - 1; i >= 0; i--) {
      const u = order[i];
      let sum = 0;
      let hasChild = false;
      for (let ei = head[u]; ei !== -1; ei = nxt[ei]) {
        const v = to[ei];
        if (v !== parent[u]) {
          hasChild = true;
          sum += leaves[v];
        }
      }
      leaves[u] = hasChild ? sum : 1;
    }
    const q = Number(data[idx++]);
    for (let i = 0; i < q; i++) {
      const x = Number(data[idx++]);
      const y = Number(data[idx++]);
      out.push(leaves[x] * leaves[y]);
    }
  }
  console.log(out.join('\n'));
}

solve();
