const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let inputIndex = 0;

const readString = () => input[inputIndex++];
const readInt = () => parseInt(readString(), 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    const k = readInt();
    const grid = new Array(n);
    for (let i = 0; i < n; i++) {
      grid[i] = readString();
    }
    const dist = new Int32Array(n);
    dist.fill(-1);
    const q = new Int32Array(n);
    let head = 0;
    let tail = 0;
    dist[0] = 0;
    q[tail++] = 0;
    while (head < tail) {
      const u = q[head++];
      if (u === n - 1) break;
      const row = grid[u];
      const lo = u - k > 0 ? u - k : 0;
      const hi = u + k < n - 1 ? u + k : n - 1;
      const nd = dist[u] + 1;
      for (let v = lo; v <= hi; v++) {
        if (dist[v] === -1 && row.charCodeAt(v) === 49) {
          dist[v] = nd;
          q[tail++] = v;
        }
      }
    }
    print(dist[n - 1]);
  }
}

solve();
printAll();
