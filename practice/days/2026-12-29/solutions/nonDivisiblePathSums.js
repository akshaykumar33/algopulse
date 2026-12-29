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
    const adj = Array.from({ length: n + 1 }, () => []);
    for (let i = 0; i < n - 1; i++) {
      const u = readInt();
      const v = readInt();
      adj[u].push(v);
      adj[v].push(u);
    }

    const color = new Int8Array(n + 1);
    const q = new Int32Array(n);
    let head = 0;
    let tail = 0;
    color[1] = 1;
    q[tail++] = 1;

    while (head < tail) {
      const u = q[head++];
      const nextColor = color[u] === 1 ? 2 : 1;
      const nexts = adj[u];
      for (let i = 0; i < nexts.length; i++) {
        const v = nexts[i];
        if (color[v] === 0) {
          color[v] = nextColor;
          q[tail++] = v;
        }
      }
    }

    const res = new Array(n);
    for (let i = 1; i <= n; i++) res[i - 1] = color[i];
    print(res.join(' '));
  }
}

solve();
printAll();
