const fs = require('fs');
const buf = fs.readFileSync(0);
let pos = 0;
const len = buf.length;

function readInt() {
  while (pos < len && buf[pos] <= 32) pos++;
  let num = 0;
  while (pos < len) {
    const c = buf[pos];
    if (c <= 32) break;
    num = num * 10 + (c - 48);
    pos++;
  }
  return num;
}

function solve() {
  const T = readInt();
  const out = [];

  for (let t = 0; t < T; t++) {
    const n = readInt();
    const k = readInt();
    const head = new Int32Array(n + 1);
    head.fill(-1);
    const to = new Int32Array(2 * (n - 1));
    const nxt = new Int32Array(2 * (n - 1));
    let ec = 0;

    for (let i = 0; i < n - 1; i++) {
      const u = readInt();
      const v = readInt();
      to[ec] = v;
      nxt[ec] = head[u];
      head[u] = ec++;
      to[ec] = u;
      nxt[ec] = head[v];
      head[v] = ec++;
    }

    const parent = new Int32Array(n + 1);
    const order = new Int32Array(n);
    let qh = 0;
    let qt = 0;
    order[qt++] = 1;
    parent[1] = -1;

    while (qh < qt) {
      const u = order[qh++];
      for (let e = head[u]; e !== -1; e = nxt[e]) {
        const v = to[e];
        if (v !== parent[u]) {
          parent[v] = u;
          order[qt++] = v;
        }
      }
    }

    const h = new Int32Array(n + 1);
    let ans = 0;
    for (let i = n - 1; i >= 0; i--) {
      const u = order[i];
      if (h[u] < k) ans++;
      const p = parent[u];
      if (p !== -1) {
        const cand = h[u] + 1;
        if (cand > h[p]) h[p] = cand;
      }
    }

    out.push(ans);
  }

  console.log(out.join('\n'));
}

solve();
