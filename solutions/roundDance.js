const fs = require('fs');
const tokens = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;
const readInt = () => parseInt(tokens[ptr++], 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  if (tokens.length === 0 || tokens[0] === '') return;
  const t = readInt();
  for (let tc = 0; tc < t; tc++) {
    const n = readInt();
    const a = new Int32Array(n + 1);
    const parent = new Int32Array(n + 1);
    const sz = new Int32Array(n + 1);
    const deg = new Int32Array(n + 1);
    for (let i = 1; i <= n; i++) {
      a[i] = readInt();
      parent[i] = i;
      sz[i] = 1;
    }

    const find = (x) => {
      while (parent[x] !== x) {
        parent[x] = parent[parent[x]];
        x = parent[x];
      }
      return x;
    };

    for (let i = 1; i <= n; i++) {
      const v = a[i];
      if (i < v || a[v] !== i) {
        deg[i]++;
        deg[v]++;
        const ru = find(i);
        const rv = find(v);
        if (ru !== rv) {
          if (sz[ru] < sz[rv]) {
            parent[ru] = rv;
            sz[rv] += sz[ru];
          } else {
            parent[rv] = ru;
            sz[ru] += sz[rv];
          }
        }
      }
    }

    const hasLeaf = new Uint8Array(n + 1);
    for (let i = 1; i <= n; i++) {
      if (deg[i] === 1) {
        hasLeaf[find(i)] = 1;
      }
    }

    let comps = 0;
    let cycles = 0;
    for (let i = 1; i <= n; i++) {
      if (parent[i] === i) {
        comps++;
        if (!hasLeaf[i]) cycles++;
      }
    }

    const minDances = cycles + (comps > cycles ? 1 : 0);
    print(`${minDances} ${comps}`);
  }
}

solve();
printAll();
