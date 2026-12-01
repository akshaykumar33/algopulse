'use strict';

const fs = require('fs');

function solve() {
  const buf = fs.readFileSync(0);
  const len = buf.length;
  let ptr = 0;

  function readInt() {
    while (ptr < len && buf[ptr] <= 32) ptr++;
    let res = 0;
    while (ptr < len && buf[ptr] > 32) {
      res = res * 10 + (buf[ptr] - 48);
      ptr++;
    }
    return res;
  }

  const n = readInt();
  const m = readInt();
  const head = new Int32Array(n + 1).fill(-1);
  const to = new Int32Array(2 * m);
  const next = new Int32Array(2 * m);
  const deg = new Int32Array(n + 1);

  let ec = 0;
  for (let i = 0; i < m; i++) {
    const u = readInt();
    const v = readInt();
    to[ec] = v;
    next[ec] = head[u];
    head[u] = ec++;
    to[ec] = u;
    next[ec] = head[v];
    head[v] = ec++;
    deg[u]++;
    deg[v]++;
  }

  let root = 1;
  for (let i = 2; i <= n; i++) {
    if (deg[i] > deg[root]) root = i;
  }

  const vis = new Uint8Array(n + 1);
  const q = new Int32Array(n);
  let qh = 0;
  let qt = 0;
  vis[root] = 1;
  q[qt++] = root;

  const out = [];
  while (qh < qt) {
    const u = q[qh++];
    for (let e = head[u]; e !== -1; e = next[e]) {
      const v = to[e];
      if (!vis[v]) {
        vis[v] = 1;
        q[qt++] = v;
        out.push(`${u} ${v}`);
      }
    }
  }

  process.stdout.write(out.join('\n') + '\n');
}

solve();
