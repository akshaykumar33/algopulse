const fs = require('fs');

function solve() {
  const tokens = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
  if (!tokens.length || !tokens[0]) return;
  let ptr = 0;
  const t = parseInt(tokens[ptr++], 10);
  const out = [];
  for (let tc = 0; tc < t; tc++) {
    const n = parseInt(tokens[ptr++], 10);
    const k = parseInt(tokens[ptr++], 10);
    const isMarked = new Uint8Array(n + 1);
    let firstMarked = 0;
    for (let i = 0; i < k; i++) {
      const v = parseInt(tokens[ptr++], 10);
      isMarked[v] = 1;
      if (i === 0) firstMarked = v;
    }
    const head = new Int32Array(n + 1).fill(-1);
    const to = new Int32Array(2 * n);
    const nxt = new Int32Array(2 * n);
    let ec = 0;
    for (let i = 0; i < n - 1; i++) {
      const u = parseInt(tokens[ptr++], 10);
      const v = parseInt(tokens[ptr++], 10);
      to[ec] = v;
      nxt[ec] = head[u];
      head[u] = ec++;
      to[ec] = u;
      nxt[ec] = head[v];
      head[v] = ec++;
    }
    if (k === 1) {
      out.push(0);
      continue;
    }
    const dist = new Int32Array(n + 1);
    const q = new Int32Array(n + 1);
    const bfs = (start) => {
      dist.fill(-1);
      dist[start] = 0;
      q[0] = start;
      let qh = 0;
      let qt = 1;
      let bestU = start;
      let bestD = 0;
      while (qh < qt) {
        const u = q[qh++];
        const du = dist[u];
        if (isMarked[u] && du > bestD) {
          bestD = du;
          bestU = u;
        }
        for (let e = head[u]; e !== -1; e = nxt[e]) {
          const v = to[e];
          if (dist[v] === -1) {
            dist[v] = du + 1;
            q[qt++] = v;
          }
        }
      }
      return [bestU, bestD];
    };
    const [u] = bfs(firstMarked);
    const [, diam] = bfs(u);
    out.push((diam + 1) >> 1);
  }
  console.log(out.join('\n'));
}

solve();
