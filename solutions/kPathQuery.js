const fs = require('fs');
const data = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;
const nextInt = () => parseInt(data[ptr++], 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const T = nextInt();
  const LOG = 18;
  for (let t = 0; t < T; t++) {
    const n = nextInt();
    const head = new Int32Array(n + 1).fill(-1);
    const to = new Int32Array((n - 1) * 2);
    const nxt = new Int32Array((n - 1) * 2);
    let ec = 0;
    for (let i = 0; i < n - 1; i++) {
      const u = nextInt();
      const v = nextInt();
      to[ec] = v;
      nxt[ec] = head[u];
      head[u] = ec++;
      to[ec] = u;
      nxt[ec] = head[v];
      head[v] = ec++;
    }
    const up = new Array(LOG);
    for (let k = 0; k < LOG; k++) up[k] = new Int32Array(n + 1);
    const depth = new Int32Array(n + 1);
    const tin = new Int32Array(n + 1);
    const tout = new Int32Array(n + 1);
    const stNode = new Int32Array(n + 5);
    const stEdge = new Int32Array(n + 5);
    let top = 0;
    let timer = 0;
    stNode[top] = 1;
    stEdge[top] = head[1];
    tin[1] = ++timer;
    up[0][1] = 1;
    top++;
    while (top > 0) {
      const u = stNode[top - 1];
      const e = stEdge[top - 1];
      if (e === -1) {
        tout[u] = timer;
        top--;
        continue;
      }
      stEdge[top - 1] = nxt[e];
      const v = to[e];
      if (v === up[0][u]) continue;
      up[0][v] = u;
      depth[v] = depth[u] + 1;
      tin[v] = ++timer;
      stNode[top] = v;
      stEdge[top] = head[v];
      top++;
    }
    for (let k = 1; k < LOG; k++) {
      const prev = up[k - 1];
      const cur = up[k];
      for (let i = 1; i <= n; i++) {
        cur[i] = prev[prev[i]];
      }
    }
    const isAnc = (a, b) => tin[a] <= tin[b] && tout[b] <= tout[a];
    const lca = (a, b) => {
      if (isAnc(a, b)) return a;
      if (isAnc(b, a)) return b;
      for (let k = LOG - 1; k >= 0; k--) {
        const na = up[k][a];
        if (!isAnc(na, b)) a = na;
      }
      return up[0][a];
    };
    const q = nextInt();
    for (let i = 0; i < q; i++) {
      const k = nextInt();
      const nodes = new Int32Array(k);
      let u = 0;
      let maxD = -1;
      for (let j = 0; j < k; j++) {
        const x = nextInt();
        nodes[j] = x;
        if (depth[x] > maxD) {
          maxD = depth[x];
          u = x;
        }
      }
      if (k <= 2) {
        print('YES');
        continue;
      }
      let v = -1;
      let maxD2 = -1;
      for (let j = 0; j < k; j++) {
        const x = nodes[j];
        if (!isAnc(x, u) && depth[x] > maxD2) {
          maxD2 = depth[x];
          v = x;
        }
      }
      if (v === -1) {
        print('YES');
        continue;
      }
      const w = lca(u, v);
      const dw = depth[w];
      let ok = true;
      for (let j = 0; j < k; j++) {
        const x = nodes[j];
        if (depth[x] < dw || (!isAnc(x, u) && !isAnc(x, v))) {
          ok = false;
          break;
        }
      }
      print(ok ? 'YES' : 'NO');
    }
  }
}

solve();
printAll();
