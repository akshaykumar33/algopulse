const fs = require('fs');
const data = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let idx = 0;

const readInt = () => parseInt(data[idx++], 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  if (data.length === 0 || data[0] === '') return;
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    const m = readInt();
    const adj = new Uint8Array(n * n);
    for (let i = 0; i < m; i++) {
      const a = readInt() - 1;
      const b = readInt() - 1;
      if (a !== b) {
        adj[a * n + b] = 1;
        adj[b * n + a] = 1;
      }
    }
    const color = new Int8Array(n);
    color.fill(-1);
    const q = new Int32Array(n);
    let ok = true;
    for (let s = 0; s < n && ok; s++) {
      if (color[s] !== -1) continue;
      color[s] = 0;
      let head = 0;
      let tail = 0;
      q[tail++] = s;
      while (head < tail && ok) {
        const u = q[head++];
        const cu = color[u];
        const base = u * n;
        for (let v = 0; v < n; v++) {
          if (v === u || adj[base + v] === 1) continue;
          if (color[v] === -1) {
            color[v] = cu ^ 1;
            q[tail++] = v;
          } else if (color[v] === cu) {
            ok = false;
            break;
          }
        }
      }
    }
    print(ok ? 'YES' : 'NO');
  }
}

solve();
printAll();
