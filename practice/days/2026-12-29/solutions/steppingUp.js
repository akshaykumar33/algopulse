const fs = require('fs');
const data = fs.readFileSync(0, 'utf-8').trim();
const tokens = data.length ? data.split(/\s+/) : [];
let ptr = 0;

const readInt = () => parseInt(tokens[ptr++], 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  if (!tokens.length) return;
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    const m = readInt();
    const adj = Array.from({ length: n + 1 }, () => []);
    const indeg = new Int32Array(n + 1);
    for (let i = 0; i < m; i++) {
      const a = readInt();
      const b = readInt();
      adj[a].push(b);
      indeg[b]++;
    }

    const q = new Int32Array(n);
    let head = 0;
    let tail = 0;
    const dist = new Int32Array(n + 1);
    for (let i = 1; i <= n; i++) {
      dist[i] = 1;
      if (indeg[i] === 0) q[tail++] = i;
    }

    let seen = 0;
    let ans = 1;
    while (head < tail) {
      const u = q[head++];
      seen++;
      if (dist[u] > ans) ans = dist[u];
      const nexts = adj[u];
      for (let i = 0; i < nexts.length; i++) {
        const v = nexts[i];
        if (dist[u] + 1 > dist[v]) dist[v] = dist[u] + 1;
        indeg[v]--;
        if (indeg[v] === 0) q[tail++] = v;
      }
    }

    print(seen === n ? ans : 'IMPOSSIBLE');
  }
}

solve();
printAll();
