const fs = require('fs');
const tokens = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

const readInt = () => parseInt(tokens[ptr++], 10);
const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  if (tokens[0] === '') return;
  const n = readInt();
  const k = readInt();
  const parent = new Int32Array(n + 1);
  const size = new Int32Array(n + 1);
  for (let i = 1; i <= n; i++) {
    parent[i] = i;
    size[i] = 1;
  }
  const find = (x) => {
    while (parent[x] !== x) {
      parent[x] = parent[parent[x]];
      x = parent[x];
    }
    return x;
  };
  let comps = n;
  for (let i = 0; i < k; i++) {
    let u = find(readInt());
    let v = find(readInt());
    if (u !== v) {
      if (size[u] < size[v]) {
        const tmp = u;
        u = v;
        v = tmp;
      }
      parent[v] = u;
      size[u] += size[v];
      comps--;
    }
  }
  print(k - (n - comps));
}

solve();
printAll();
