const fs = require('fs');
const raw = fs.readFileSync(0, 'utf-8').trim();
const tokens = raw ? raw.split(/\s+/) : [];
let ptr = 0;

function solve() {
  if (ptr >= tokens.length) return;
  const T = parseInt(tokens[ptr++], 10);
  const out = new Array(T);
  const head = new Int32Array(200005);
  const to = new Int32Array(400010);
  const nxt = new Int32Array(400010);
  const q = new Int32Array(200005);
  const d1 = new Int32Array(200005);
  const dA = new Int32Array(200005);
  const dB = new Int32Array(200005);

  function bfs(start, dist, n) {
    for (let i = 0; i < n; i++) dist[i] = -1;
    dist[start] = 0;
    q[0] = start;
    let l = 0;
    let r = 1;
    let far = start;
    while (l < r) {
      const u = q[l++];
      const du = dist[u];
      if (du > dist[far]) far = u;
      for (let e = head[u]; e !== -1; e = nxt[e]) {
        const v = to[e];
        if (dist[v] === -1) {
          dist[v] = du + 1;
          q[r++] = v;
        }
      }
    }
    return far;
  }

  for (let tc = 0; tc < T; tc++) {
    const n = parseInt(tokens[ptr++], 10);
    const k = parseInt(tokens[ptr++], 10);
    const c = parseInt(tokens[ptr++], 10);
    for (let i = 0; i < n; i++) head[i] = -1;
    let ec = 0;
    for (let i = 0; i < n - 1; i++) {
      const u = parseInt(tokens[ptr++], 10) - 1;
      const v = parseInt(tokens[ptr++], 10) - 1;
      to[ec] = v;
      nxt[ec] = head[u];
      head[u] = ec++;
      to[ec] = u;
      nxt[ec] = head[v];
      head[v] = ec++;
    }
    const a = bfs(0, d1, n);
    const b = bfs(a, dA, n);
    bfs(b, dB, n);
    let best = 0;
    for (let u = 0; u < n; u++) {
      const ecc = dA[u] > dB[u] ? dA[u] : dB[u];
      const val = k * ecc - c * d1[u];
      if (u === 0 || val > best) best = val;
    }
    out[tc] = best;
  }
  console.log(out.join('\n'));
}

solve();
