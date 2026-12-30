const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let inputIndex = 0;

const readInt = () => parseInt(input[inputIndex++], 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    const a = readInt();
    const b = readInt();
    const adj = new Array(n + 1);
    const deg = new Int32Array(n + 1);
    for (let i = 1; i <= n; i++) adj[i] = [];
    for (let i = 0; i < n; i++) {
      const u = readInt();
      const v = readInt();
      adj[u].push(v);
      adj[v].push(u);
      deg[u]++;
      deg[v]++;
    }
    if (a === b) {
      print('NO');
      continue;
    }
    const q = new Int32Array(n);
    let head = 0;
    let tail = 0;
    const inCycle = new Uint8Array(n + 1);
    for (let i = 1; i <= n; i++) {
      inCycle[i] = 1;
      if (deg[i] === 1) q[tail++] = i;
    }
    while (head < tail) {
      const u = q[head++];
      inCycle[u] = 0;
      const nb = adj[u];
      for (let i = 0; i < nb.length; i++) {
        const v = nb[i];
        if (inCycle[v]) {
          deg[v]--;
          if (deg[v] === 1) q[tail++] = v;
        }
      }
    }
    const distB = new Int32Array(n + 1);
    distB.fill(-1);
    head = 0;
    tail = 0;
    q[tail++] = b;
    distB[b] = 0;
    let entry = b;
    while (head < tail) {
      const u = q[head++];
      if (inCycle[u]) {
        entry = u;
        break;
      }
      const nb = adj[u];
      for (let i = 0; i < nb.length; i++) {
        const v = nb[i];
        if (distB[v] === -1) {
          distB[v] = distB[u] + 1;
          q[tail++] = v;
        }
      }
    }
    const distA = new Int32Array(n + 1);
    distA.fill(-1);
    head = 0;
    tail = 0;
    q[tail++] = a;
    distA[a] = 0;
    while (head < tail) {
      const u = q[head++];
      if (u === entry) break;
      const nb = adj[u];
      for (let i = 0; i < nb.length; i++) {
        const v = nb[i];
        if (distA[v] === -1) {
          distA[v] = distA[u] + 1;
          q[tail++] = v;
        }
      }
    }
    print(distB[entry] < distA[entry] ? 'YES' : 'NO');
  }
}

solve();
printAll();
