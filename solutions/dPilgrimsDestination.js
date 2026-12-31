const fs = require('fs');

const input = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let idx = 0;
const nextInt = () => parseInt(input[idx++], 10);
const nextBigInt = () => BigInt(input[idx++]);

const T = nextInt();
const out = [];

for (let t = 0; t < T; t++) {
  const n = nextInt();
  const m = nextInt();
  const energy = new Array(m);
  for (let i = 0; i < m; i++) energy[i] = nextBigInt();

  const head = new Int32Array(n + 1);
  head.fill(-1);
  const to = new Int32Array(2 * (n - 1));
  const w = new Int32Array(2 * (n - 1));
  const nxt = new Int32Array(2 * (n - 1));
  let ec = 0;
  function addEdge(u, v, k) {
    to[ec] = v;
    w[ec] = k;
    nxt[ec] = head[u];
    head[u] = ec++;
  }
  for (let i = 0; i < n - 1; i++) {
    const u = nextInt();
    const v = nextInt();
    const k = nextInt();
    addEdge(u, v, k);
    addEdge(v, u, k);
  }

  const parent = new Int32Array(n + 1);
  const depth = new Int32Array(n + 1);
  const dist = new Array(n + 1);
  dist[1] = 0n;
  depth[1] = 1;
  const stack = new Int32Array(n);
  let sp = 0;
  stack[sp++] = 1;
  const leaves = [];

  while (sp > 0) {
    const u = stack[--sp];
    let isLeaf = true;
    const du = dist[u];
    const depU = BigInt(depth[u]);
    for (let e = head[u]; e !== -1; e = nxt[e]) {
      const v = to[e];
      if (v === parent[u]) continue;
      isLeaf = false;
      parent[v] = u;
      depth[v] = depth[u] + 1;
      dist[v] = du + BigInt(w[e]) * depU;
      stack[sp++] = v;
    }
    if (isLeaf && u !== 1) leaves.push(dist[u]);
  }

  energy.sort((a, b) => (a < b ? -1 : a > b ? 1 : 0));
  leaves.sort((a, b) => (a < b ? -1 : a > b ? 1 : 0));

  let li = 0;
  for (let i = 0; i < m && li < leaves.length; i++) {
    if (energy[i] >= leaves[li]) li++;
  }
  out.push(li);
}

console.log(out.join('\n'));
