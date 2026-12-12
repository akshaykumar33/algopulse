const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

const readInt = () => parseInt(input[ptr++], 10);

function solve() {
  const t = readInt();
  const out = new Array(t);
  for (let tc = 0; tc < t; tc++) {
    const n = readInt();
    const k = readInt();
    const maxEdges = k * Math.max(0, n - 2);
    const head = new Int32Array(n + 1);
    head.fill(-1);
    const to = new Int32Array(maxEdges);
    const next = new Int32Array(maxEdges);
    const indeg = new Int32Array(n + 1);
    let ec = 0;
    for (let i = 0; i < k; i++) {
      readInt();
      if (n > 1) {
        let prev = readInt();
        for (let j = 2; j < n; j++) {
          const cur = readInt();
          to[ec] = cur;
          next[ec] = head[prev];
          head[prev] = ec++;
          indeg[cur]++;
          prev = cur;
        }
      }
    }
    const q = new Int32Array(n);
    let qh = 0;
    let qt = 0;
    for (let i = 1; i <= n; i++) {
      if (indeg[i] === 0) q[qt++] = i;
    }
    while (qh < qt) {
      const u = q[qh++];
      for (let e = head[u]; e !== -1; e = next[e]) {
        const v = to[e];
        if (--indeg[v] === 0) q[qt++] = v;
      }
    }
    out[tc] = qt === n ? 'YES' : 'NO';
  }
  console.log(out.join('\n'));
}

solve();
