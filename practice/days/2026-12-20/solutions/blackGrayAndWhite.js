const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;

function isGray(n, k, x, head, to, next, comp, q) {
  for (let i = 1; i <= n; i++) comp[i] = 0;
  let cid = 0;
  for (let e = head[x]; e !== -1; e = next[e]) {
    const start = to[e];
    cid++;
    comp[start] = cid;
    let qh = 0;
    let qt = 0;
    q[qt++] = start;
    while (qh < qt) {
      const u = q[qh++];
      for (let e2 = head[u]; e2 !== -1; e2 = next[e2]) {
        const v = to[e2];
        if (v !== x && comp[v] === 0) {
          comp[v] = cid;
          q[qt++] = v;
        }
      }
    }
  }
  const lo = Math.max(1, k - n);
  const hi = Math.min(n, k - 1);
  for (let i = lo; i <= hi; i++) {
    const j = k - i;
    if (i < j && comp[i] !== comp[j]) return true;
  }
  return false;
}

function solve() {
  const T = Number(data[ptr++]);
  const out = [];
  for (let t = 0; t < T; t++) {
    const n = Number(data[ptr++]);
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
    if ((n & 1) === 0) {
      out.push(n + 1);
      continue;
    }
    const comp = new Int32Array(n + 1);
    const q = new Int32Array(n + 1);
    const mid = (n + 1) >> 1;
    if (isGray(n, n + 1, mid, head, to, next, comp, q)) {
      out.push(n + 1);
    } else if (isGray(n, n, n, head, to, next, comp, q)) {
      out.push(n);
    } else if (isGray(n, n + 2, 1, head, to, next, comp, q)) {
      out.push(n + 2);
    } else {
      out.push(n + 1);
    }
  }
  console.log(out.join('\n'));
}

solve();
