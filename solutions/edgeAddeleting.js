const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
const t = +data[ptr++];
const out = [];
for (let tc = 0; tc < t; tc++) {
  const n = +data[ptr++];
  const m = +data[ptr++];
  const head = new Int32Array(n + 1).fill(-1);
  const to = new Int32Array(2 * (n - 1));
  const nxt = new Int32Array(2 * (n - 1));
  let ep = 0;
  for (let i = 0; i < n - 1; i++) {
    const u = +data[ptr++];
    const v = +data[ptr++];
    to[ep] = v; nxt[ep] = head[u]; head[u] = ep++;
    to[ep] = u; nxt[ep] = head[v]; head[v] = ep++;
  }
  const dist = new Int32Array(n + 1).fill(-1);
  const q = new Int32Array(n + 1);
  let qh = 0, qt = 0;
  dist[n] = 0;
  q[qt++] = n;
  while (qh < qt) {
    const u = q[qh++];
    const d = dist[u];
    for (let e = head[u]; e !== -1; e = nxt[e]) {
      const v = to[e];
      if (dist[v] === -1) {
        dist[v] = d + 1;
        if (v !== 1) q[qt++] = v;
      }
    }
  }
  let ans = dist[1];
  for (let i = 0; i < m; i++) {
    const v = +data[ptr++];
    if (dist[v] !== -1 && dist[v] + 1 > ans) ans = dist[v] + 1;
  }
  out.push(ans);
}
console.log(out.join('\n'));
