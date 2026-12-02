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
  const adj = Array.from({ length: n + 1 }, () => []);
  for (let i = 0; i < n - 1; i++) {
    const u = readInt();
    const v = readInt();
    adj[u].push(v);
    adj[v].push(u);
  }

  const parent = new Int32Array(n + 1);
  const order = new Int32Array(n);
  let head = 0;
  let tail = 0;
  order[tail++] = 1;
  parent[1] = -1;
  while (head < tail) {
    const u = order[head++];
    const nb = adj[u];
    for (let i = 0; i < nb.length; i++) {
      const v = nb[i];
      if (v !== parent[u]) {
        parent[v] = u;
        order[tail++] = v;
      }
    }
  }

  const sz = new Int32Array(n + 1);
  sz.fill(1);
  for (let i = n - 1; i >= 1; i--) {
    const u = order[i];
    sz[parent[u]] += sz[u];
  }

  let totalMask = 0n;
  for (let u = 1; u <= n; u++) {
    const nb = adj[u];
    if (nb.length < 2) continue;
    let mask = 1n;
    for (let i = 0; i < nb.length; i++) {
      const v = nb[i];
      const s = v === parent[u] ? n - sz[u] : sz[v];
      mask |= mask << BigInt(s);
    }
    totalMask |= mask;
  }

  const pairs = [];
  totalMask >>= 1n;
  for (let a = 1; a <= n - 2; a++) {
    if ((totalMask & 1n) === 1n) {
      pairs.push(`${a} ${n - 1 - a}`);
    }
    totalMask >>= 1n;
  }

  print(pairs.length);
  for (let i = 0; i < pairs.length; i++) {
    print(pairs[i]);
  }
}

solve();
printAll();
