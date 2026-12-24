const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let idx = 0;
const readInt = () => parseInt(data[idx++], 10);

function solve() {
  const n = readInt();
  if (n <= 1) {
    console.log(n);
    return;
  }
  const edges = 2 * (n - 1);
  const head = new Int32Array(n + 1).fill(-1);
  const to = new Int32Array(edges);
  const nxt = new Int32Array(edges);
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
  let sz = 0;
  order[sz++] = 1;
  parent[1] = -1;
  for (let i = 0; i < sz; i++) {
    const u = order[i];
    const p = parent[u];
    for (let e = head[u]; e !== -1; e = nxt[e]) {
      const v = to[e];
      if (v !== p) {
        parent[v] = u;
        order[sz++] = v;
      }
    }
  }

  const kill = new Int32Array(n + 1);
  const best = new Int32Array(n + 1);
  for (let i = sz - 1; i >= 0; i--) {
    const u = order[i];
    const p = parent[u];
    let sumBest = 0;
    let maxDelta = -1000000000;
    let hasChild = false;
    for (let e = head[u]; e !== -1; e = nxt[e]) {
      const v = to[e];
      if (v !== p) {
        hasChild = true;
        sumBest += best[v];
        const d = kill[v] - best[v];
        if (d > maxDelta) maxDelta = d;
      }
    }
    if (!hasChild) {
      kill[u] = 0;
      best[u] = 1;
    } else {
      const k = sumBest + maxDelta;
      kill[u] = k;
      best[u] = k > 1 ? k : 1;
    }
  }
  console.log(best[1]);
}

solve();
