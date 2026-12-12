const fs = require('fs');
const tokens = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

const readInt = () => parseInt(tokens[ptr++], 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const T = readInt();
  for (let tc = 0; tc < T; tc++) {
    const n = readInt();
    const a = readInt();
    const b = readInt();
    const head = new Int32Array(n + 1).fill(-1);
    const to = new Int32Array(2 * n);
    const wt = new Int32Array(2 * n);
    const nxt = new Int32Array(2 * n);
    let ec = 0;
    const addEdge = (u, v, w) => {
      to[ec] = v;
      wt[ec] = w;
      nxt[ec] = head[u];
      head[u] = ec++;
    };
    for (let i = 0; i < n - 1; i++) {
      const u = readInt();
      const v = readInt();
      const w = readInt();
      addEdge(u, v, w);
      addEdge(v, u, w);
    }
    const stk = new Int32Array(n);
    const par = new Int32Array(n + 1);
    const xorv = new Int32Array(n + 1);
    const set = new Set([0]);
    let top = 0;
    stk[top++] = a;
    par[a] = 0;
    xorv[a] = 0;
    while (top > 0) {
      const u = stk[--top];
      for (let e = head[u]; e !== -1; e = nxt[e]) {
        const v = to[e];
        if (v === par[u] || v === b) continue;
        par[v] = u;
        xorv[v] = xorv[u] ^ wt[e];
        set.add(xorv[v]);
        stk[top++] = v;
      }
    }
    top = 0;
    stk[top++] = b;
    par[b] = 0;
    xorv[b] = 0;
    let found = false;
    while (top > 0 && !found) {
      const u = stk[--top];
      for (let e = head[u]; e !== -1; e = nxt[e]) {
        const v = to[e];
        if (v === par[u]) continue;
        par[v] = u;
        xorv[v] = xorv[u] ^ wt[e];
        if (set.has(xorv[v])) {
          found = true;
          break;
        }
        stk[top++] = v;
      }
    }
    print(found ? 'YES' : 'NO');
  }
}

solve();
printAll();
