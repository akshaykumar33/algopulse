const fs = require('fs');
const buf = fs.readFileSync(0);
let idx = 0;
const len = buf.length;

function readInt() {
  while (idx < len && buf[idx] <= 32) idx++;
  let val = 0;
  while (idx < len && buf[idx] > 32) {
    val = val * 10 + (buf[idx] - 48);
    idx++;
  }
  return val;
}

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  if (len === 0) return;
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    const q = readInt();
    for (let i = 0; i < n - 1; i++) {
      readInt();
      readInt();
    }

    const parent = new Int32Array(n + 1);
    const sz = new Int32Array(n + 1);
    const xr = new Int32Array(n + 1);
    for (let i = 1; i <= n; i++) {
      parent[i] = i;
      sz[i] = 1;
    }

    const find = (x) => {
      let cur = x;
      let acc = 0;
      while (parent[cur] !== cur) {
        acc ^= xr[cur];
        cur = parent[cur];
      }
      const root = cur;
      cur = x;
      while (parent[cur] !== cur) {
        const p = parent[cur];
        const nextAcc = acc ^ xr[cur];
        xr[cur] = acc;
        parent[cur] = root;
        acc = nextAcc;
        cur = p;
      }
      return root;
    };

    for (let i = 0; i < q; i++) {
      const type = readInt();
      const u = readInt();
      const v = readInt();
      if (type === 1) {
        const r = readInt();
        let ru = find(u);
        let rv = find(v);
        if (ru === rv) {
          print(((xr[u] ^ xr[v]) === r) ? 'AC' : 'WA');
        } else {
          if (sz[ru] < sz[rv]) {
            const tmp = ru;
            ru = rv;
            rv = tmp;
          }
          xr[rv] = xr[u] ^ xr[v] ^ r;
          parent[rv] = ru;
          sz[ru] += sz[rv];
          print('AC');
        }
      } else {
        const ru = find(u);
        const rv = find(v);
        if (ru !== rv) {
          print(-1);
        } else {
          print(xr[u] ^ xr[v]);
        }
      }
    }
  }
}

solve();
printAll();
