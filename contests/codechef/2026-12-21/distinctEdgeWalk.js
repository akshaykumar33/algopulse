'use strict';
const fs = require('fs');

const buf = fs.readFileSync(0);
let ptr = 0;
const len = buf.length;
function readInt() {
  while (ptr < len && buf[ptr] <= 32) ptr++;
  let num = 0;
  while (ptr < len && buf[ptr] > 32) {
    num = num * 10 + (buf[ptr++] - 48);
  }
  return num;
}

function dijkstra(start, n, head, to, wt, nxt, dist, heapN, heapD) {
  dist.fill(1e30);
  dist[start] = 0;
  let hlen = 1;
  heapN[0] = start;
  heapD[0] = 0;

  while (hlen > 0) {
    const u = heapN[0];
    const d = heapD[0];
    hlen--;
    if (hlen > 0) {
      heapN[0] = heapN[hlen];
      heapD[0] = heapD[hlen];
      let i = 0;
      while (true) {
        const l = (i << 1) + 1;
        const r = l + 1;
        let best = i;
        if (l < hlen && heapD[l] < heapD[best]) best = l;
        if (r < hlen && heapD[r] < heapD[best]) best = r;
        if (best === i) break;
        const tn = heapN[best]; heapN[best] = heapN[i]; heapN[i] = tn;
        const td = heapD[best]; heapD[best] = heapD[i]; heapD[i] = td;
        i = best;
      }
    }
    if (d !== dist[u]) continue;
    for (let e = head[u]; e !== -1; e = nxt[e]) {
      const v = to[e];
      const nd = d + wt[e];
      if (nd < dist[v]) {
        dist[v] = nd;
        let i = hlen++;
        heapN[i] = v;
        heapD[i] = nd;
        while (i > 0) {
          const p = (i - 1) >> 1;
          if (heapD[p] <= heapD[i]) break;
          const tn = heapN[p]; heapN[p] = heapN[i]; heapN[i] = tn;
          const td = heapD[p]; heapD[p] = heapD[i]; heapD[i] = td;
          i = p;
        }
      }
    }
  }
}

const out = [];
const T = readInt();
for (let tc = 0; tc < T; tc++) {
  const n = readInt();
  const m = readInt();
  const s = readInt();
  const t = readInt();
  const v = readInt();

  const head = new Int32Array(n + 1).fill(-1);
  const to = new Int32Array(2 * m);
  const wt = new Float64Array(2 * m);
  const nxt = new Int32Array(2 * m);
  let ec = 0;
  for (let i = 0; i < m; i++) {
    const a = readInt();
    const b = readInt();
    const c = readInt();
    to[ec] = b; wt[ec] = c; nxt[ec] = head[a]; head[a] = ec++;
    to[ec] = a; wt[ec] = c; nxt[ec] = head[b]; head[b] = ec++;
  }

  const distS = new Float64Array(n + 1);
  const distT = new Float64Array(n + 1);
  const distV = new Float64Array(n + 1);
  const cap = Math.max(4, 2 * m + 4);
  const heapN = new Int32Array(cap);
  const heapD = new Float64Array(cap);

  dijkstra(s, n, head, to, wt, nxt, distS, heapN, heapD);
  dijkstra(t, n, head, to, wt, nxt, distT, heapN, heapD);
  dijkstra(v, n, head, to, wt, nxt, distV, heapN, heapD);

  let ans = 1e30;
  for (let x = 1; x <= n; x++) {
    const cur = distS[x] + distT[x] + distV[x];
    if (cur < ans) ans = cur;
  }
  out.push(ans);
}

console.log(out.join('\n'));
