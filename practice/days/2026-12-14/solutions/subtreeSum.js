const fs = require('fs');

function solve() {
  const raw = fs.readFileSync(0, 'utf-8');
  let ptr = 0;
  const len = raw.length;
  const readInt = () => {
    while (ptr < len && raw.charCodeAt(ptr) <= 32) ptr++;
    if (ptr >= len) return 0;
    let res = 0;
    while (ptr < len) {
      const c = raw.charCodeAt(ptr);
      if (c <= 32) break;
      res = res * 10 + (c - 48);
      ptr++;
    }
    return res;
  };

  while (ptr < len && raw.charCodeAt(ptr) <= 32) ptr++;
  if (ptr >= len) return;

  const n = readInt();
  const head = new Int32Array(n + 1).fill(-1);
  const to = new Int32Array(2 * n);
  const next = new Int32Array(2 * n);
  let ec = 0;

  for (let i = 0; i < n - 1; i++) {
    const u = readInt();
    const v = readInt();
    to[ec] = v;
    next[ec] = head[u];
    head[u] = ec++;
    to[ec] = u;
    next[ec] = head[v];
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
    for (let e = head[u]; e !== -1; e = next[e]) {
      const v = to[e];
      if (parent[v] === 0) {
        parent[v] = u;
        order[qt++] = v;
      }
    }
  }

  const sub = new Float64Array(n + 1);
  for (let i = 1; i <= n; i++) sub[i] = i;
  for (let i = qt - 1; i >= 1; i--) {
    const u = order[i];
    sub[parent[u]] += sub[u];
  }

  const out = new Array(n);
  for (let i = 1; i <= n; i++) out[i - 1] = sub[i];
  console.log(out.join(' '));
}

solve();
