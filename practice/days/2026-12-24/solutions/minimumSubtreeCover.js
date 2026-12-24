const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;

function nextInt() {
  return parseInt(data[ptr++], 10);
}

const out = [];

function solve() {
  const T = nextInt();
  for (let tc = 0; tc < T; tc++) {
    const n = nextInt();
    const k = nextInt();
    const head = new Int32Array(n + 1).fill(-1);
    const to = new Int32Array(2 * n);
    const nxt = new Int32Array(2 * n);
    let eCnt = 0;
    for (let i = 0; i < n - 1; i++) {
      const u = nextInt();
      const v = nextInt();
      to[eCnt] = v; nxt[eCnt] = head[u]; head[u] = eCnt++;
      to[eCnt] = u; nxt[eCnt] = head[v]; head[v] = eCnt++;
    }

    if (k === 1) {
      out.push(1);
      continue;
    }

    const q = new Int32Array(n);
    const dist = new Int32Array(n + 1).fill(-1);
    let qh = 0;
    let qt = 0;
    q[qt++] = 1;
    dist[1] = 0;
    let far = 1;
    while (qh < qt) {
      const u = q[qh++];
      if (dist[u] > dist[far]) far = u;
      for (let e = head[u]; e !== -1; e = nxt[e]) {
        const v = to[e];
        if (dist[v] === -1) {
          dist[v] = dist[u] + 1;
          q[qt++] = v;
        }
      }
    }

    const parent = new Int32Array(n + 1);
    const order = new Int32Array(n);
    let ordLen = 0;
    q[0] = far;
    qh = 0;
    qt = 1;
    parent[far] = -1;
    while (qh < qt) {
      const u = q[qh++];
      order[ordLen++] = u;
      for (let e = head[u]; e !== -1; e = nxt[e]) {
        const v = to[e];
        if (v !== parent[u]) {
          parent[v] = u;
          q[qt++] = v;
        }
      }
    }

    const height = new Int32Array(n + 1);
    const branches = [];
    for (let i = ordLen - 1; i >= 0; i--) {
      const u = order[i];
      let bestChildH = 0;
      for (let e = head[u]; e !== -1; e = nxt[e]) {
        const v = to[e];
        if (v === parent[u]) continue;
        const hv = height[v];
        if (hv > bestChildH) {
          if (bestChildH > 0) branches.push(bestChildH);
          bestChildH = hv;
        } else {
          branches.push(hv);
        }
      }
      height[u] = bestChildH + 1;
    }
    branches.push(height[far]);
    branches.sort((a, b) => b - a);

    let sum = 0;
    let c = 0;
    while (c < branches.length && sum < k) {
      sum += branches[c++];
    }
    out.push(c + 1);
  }
}

solve();
console.log(out.join('\n'));
