const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let idx = 0;

const readInt = () => parseInt(input[idx++], 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    const x = readInt();
    const y = readInt();
    const p = new Int32Array(n + 1);
    for (let i = 1; i <= n; i++) p[i] = readInt();
    const parent = new Int32Array(n + 1);
    for (let i = 1; i <= n; i++) parent[i] = i;
    const find = (a) => {
      let r = a;
      while (parent[r] !== r) r = parent[r];
      while (parent[a] !== r) {
        const nxt = parent[a];
        parent[a] = r;
        a = nxt;
      }
      return r;
    };
    const unite = (a, b) => {
      const ra = find(a);
      const rb = find(b);
      if (ra !== rb) parent[rb] = ra;
    };
    for (let i = 1; i + x <= n; i++) unite(i, i + x);
    for (let i = 1; i + y <= n; i++) unite(i, i + y);
    let ok = true;
    for (let i = 1; i <= n; i++) {
      if (find(i) !== find(p[i])) {
        ok = false;
        break;
      }
    }
    print(ok ? 'YES' : 'NO');
  }
}

solve();
printAll();
