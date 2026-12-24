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
    const eid = new Int32Array(m);
    const nxt = new Int32Array(m);
    let e = 0;
    for (let i = 1; i <= n - 1; i++) {
      const u = Number(data[idx++]);
      const v = Number(data[idx++]);
      to[e] = v;
      eid[e] = i;
      nxt[e] = head[u];
      head[u] = e++;
      to[e] = u;
      eid[e] = i;
      nxt[e] = head[v];
      head[v] = e++;
    }
    const parent = new Int32Array(n + 1);
    const dp = new Int32Array(n + 1);
    const id = new Int32Array(n + 1);
    const q = new Int32Array(n);
    let qh = 0;
    let qt = 0;
    q[qt++] = 1;
    parent[1] = -1;
    dp[1] = 1;
    id[1] = 0;
    let ans = 1;
    while (qh < qt) {
      const u = q[qh++];
      for (let ei = head[u]; ei !== -1; ei = nxt[ei]) {
        const v = to[ei];
        if (v !== parent[u]) {
          parent[v] = u;
          id[v] = eid[ei];
          dp[v] = eid[ei] > id[u] ? dp[u] : dp[u] + 1;
          if (dp[v] > ans) ans = dp[v];
          q[qt++] = v;
        }
      }
    }
    out.push(ans);
  }
  console.log(out.join('\n'));
}

solve();
