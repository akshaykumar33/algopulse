const fs = require('fs');
const data = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

const readInt = () => parseInt(data[ptr++], 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const MAXN = 100005;
  const parent = new Int32Array(MAXN);
  const diff = new Uint8Array(MAXN);
  const stack = new Int32Array(MAXN);

  const find = (x) => {
    let top = 0;
    let cur = x;
    while (parent[cur] !== cur) {
      stack[top++] = cur;
      cur = parent[cur];
    }
    let p = 0;
    while (top > 0) {
      const node = stack[--top];
      p ^= diff[node];
      diff[node] = p;
      parent[node] = cur;
    }
    return cur;
  };

  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    const q = readInt();
    for (let i = 1; i <= n; i++) {
      parent[i] = i;
      diff[i] = 0;
    }

    let ok = true;
    for (let i = 0; i < q; i++) {
      const u = readInt();
      const v = readInt();
      const w = readInt();
      if (!ok) continue;
      if (u === v) {
        if (w !== 0) ok = false;
        continue;
      }
      const ru = find(u);
      const rv = find(v);
      const du = diff[u];
      const dv = diff[v];
      if (ru === rv) {
        if ((du ^ dv) !== w) ok = false;
      } else {
        parent[ru] = rv;
        diff[ru] = du ^ dv ^ w;
      }
    }

    print(ok ? 'yes' : 'no');
  }
}

solve();
printAll();
