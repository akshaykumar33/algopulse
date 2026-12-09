const fs = require('fs');

function solve() {
  const buf = fs.readFileSync(0, 'utf8');
  const len = buf.length;
  let pos = 0;

  function nextInt() {
    while (pos < len && buf.charCodeAt(pos) <= 32) pos++;
    if (pos >= len) return null;
    let sign = 1;
    if (buf.charCodeAt(pos) === 45) {
      sign = -1;
      pos++;
    }
    let res = 0;
    while (pos < len && buf.charCodeAt(pos) > 32) {
      res = res * 10 + (buf.charCodeAt(pos) - 48);
      pos++;
    }
    return res * sign;
  }

  const n = nextInt();
  if (n === null) return;
  const m = nextInt();

  const head = new Int32Array(n + 1).fill(-1);
  const to = new Int32Array(m);
  const wt = new Float64Array(m);
  const nxt = new Int32Array(m);

  for (let i = 0; i < m; i++) {
    const u = nextInt();
    const v = nextInt();
    const w = nextInt();
    to[i] = v;
    wt[i] = w;
    nxt[i] = head[u];
    head[u] = i;
  }

  const dist = new Float64Array(n + 1).fill(Infinity);
  dist[1] = 0;

  const cap = n + 1;
  const q = new Int32Array(cap);
  const inQ = new Uint8Array(n + 1);
  let qh = 0;
  let qt = 0;
  q[qt++] = 1;
  inQ[1] = 1;

  while (qh !== qt) {
    const u = q[qh++];
    if (qh === cap) qh = 0;
    inQ[u] = 0;
    const du = dist[u];
    for (let e = head[u]; e !== -1; e = nxt[e]) {
      const v = to[e];
      const nd = du + wt[e];
      if (nd < dist[v]) {
        dist[v] = nd;
        if (!inQ[v]) {
          inQ[v] = 1;
          q[qt++] = v;
          if (qt === cap) qt = 0;
        }
      }
    }
  }

  const out = new Array(n);
  for (let i = 1; i <= n; i++) {
    out[i - 1] = dist[i];
  }
  console.log(out.join(' '));
}

solve();
