const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
const t = +data[ptr++];
const out = [];
for (let tc = 0; tc < t; tc++) {
  const n = +data[ptr++];
  const m = +data[ptr++];
  const head = new Int32Array(n + 1).fill(-1);
  const to = new Int32Array(2 * m);
  const nxt = new Int32Array(2 * m);
  let ep = 0;
  for (let i = 0; i < m; i++) {
    const u = +data[ptr++];
    const v = +data[ptr++];
    to[ep] = v; nxt[ep] = head[u]; head[u] = ep++;
    to[ep] = u; nxt[ep] = head[v]; head[v] = ep++;
  }
  const dist = new Int32Array(n + 1).fill(1000000000);
  const dqSize = 2 * n + 2 * m + 10;
  const dq = new Int32Array(dqSize);
  let qh = n + m + 5;
  let qt = qh;
  dist[1] = 0;
  dq[qt++] = 1;
  while (qh < qt) {
    const u = dq[qh++];
    const d = dist[u];
    if (u === n) break;
    for (let e = head[u]; e !== -1; e = nxt[e]) {
      const v = to[e];
      if (d < dist[v]) {
        dist[v] = d;
        dq[--qh] = v;
      }
    }
    if (u > 1 && d + 1 < dist[u - 1]) {
      dist[u - 1] = d + 1;
      dq[qt++] = u - 1;
    }
    if (u < n && d + 1 < dist[u + 1]) {
      dist[u + 1] = d + 1;
      dq[qt++] = u + 1;
    }
  }
  out.push(dist[n]);
}
console.log(out.join('\n'));
