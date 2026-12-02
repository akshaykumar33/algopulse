const fs = require('fs');
const tokens = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;
const readInt = () => parseInt(tokens[ptr++], 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  if (tokens.length === 0 || tokens[0] === '') return;
  const n = readInt();
  const m = readInt();
  const k = readInt();

  const parent = new Int32Array(n + 1);
  const sz = new Int32Array(n + 1);
  const hasGov = new Uint8Array(n + 1);
  for (let i = 1; i <= n; i++) {
    parent[i] = i;
    sz[i] = 1;
  }

  for (let i = 0; i < k; i++) {
    hasGov[readInt()] = 1;
  }

  const find = (x) => {
    while (parent[x] !== x) {
      parent[x] = parent[parent[x]];
      x = parent[x];
    }
    return x;
  };

  for (let i = 0; i < m; i++) {
    const u = find(readInt());
    const v = find(readInt());
    if (u !== v) {
      if (sz[u] < sz[v]) {
        parent[u] = v;
        sz[v] += sz[u];
        hasGov[v] |= hasGov[u];
      } else {
        parent[v] = u;
        sz[u] += sz[v];
        hasGov[u] |= hasGov[v];
      }
    }
  }

  let maxGov = 0;
  let freeCnt = 0;
  let totalEdges = 0;
  for (let i = 1; i <= n; i++) {
    if (parent[i] === i) {
      if (hasGov[i]) {
        if (sz[i] > maxGov) maxGov = sz[i];
        totalEdges += (sz[i] * (sz[i] - 1)) / 2;
      } else {
        freeCnt += sz[i];
      }
    }
  }

  totalEdges -= (maxGov * (maxGov - 1)) / 2;
  const merged = maxGov + freeCnt;
  totalEdges += (merged * (merged - 1)) / 2;
  print(totalEdges - m);
}

solve();
printAll();
