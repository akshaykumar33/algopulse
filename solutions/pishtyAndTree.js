const fs = require('fs');
const buf = fs.readFileSync(0);
let pos = 0;
const len = buf.length;

function nextInt() {
  while (pos < len && buf[pos] <= 32) pos++;
  let num = 0;
  while (pos < len && buf[pos] > 32) {
    num = num * 10 + (buf[pos++] - 48);
  }
  return num;
}

function solve() {
  const T = nextInt();
  const out = [];
  for (let t = 0; t < T; t++) {
    const n = nextInt();
    const head = new Int32Array(n + 1);
    const to = new Int32Array(2 * n);
    const wt = new Int32Array(2 * n);
    const nxt = new Int32Array(2 * n);
    let ec = 1;

    const eu = new Int32Array(n - 1);
    const ev = new Int32Array(n - 1);
    const ew = new Int32Array(n - 1);
    const eOrder = new Int32Array(n - 1);

    for (let i = 0; i < n - 1; i++) {
      const u = nextInt();
      const v = nextInt();
      const c = nextInt();
      eu[i] = u;
      ev[i] = v;
      ew[i] = c;
      eOrder[i] = i;

      to[ec] = v;
      wt[ec] = c;
      nxt[ec] = head[u];
      head[u] = ec++;

      to[ec] = u;
      wt[ec] = c;
      nxt[ec] = head[v];
      head[v] = ec++;
    }

    const parent = new Int32Array(n + 1);
    const tin = new Int32Array(n + 1);
    const tout = new Int32Array(n + 1);
    const stackNode = new Int32Array(n + 1);
    const stackEdge = new Int32Array(n + 1);
    let top = 0;
    let timer = 0;

    stackNode[top] = 1;
    stackEdge[top] = head[1];
    tin[1] = ++timer;
    top++;

    while (top > 0) {
      const u = stackNode[top - 1];
      const e = stackEdge[top - 1];
      if (e === 0) {
        tout[u] = timer;
        top--;
        continue;
      }
      stackEdge[top - 1] = nxt[e];
      const v = to[e];
      if (v === parent[u]) continue;
      parent[v] = u;
      tin[v] = ++timer;
      stackNode[top] = v;
      stackEdge[top] = head[v];
      top++;
    }

    const m = nextInt();
    const qu = new Int32Array(m);
    const qv = new Int32Array(m);
    const qk = new Int32Array(m);
    const qOrder = new Int32Array(m);
    const ans = new Int32Array(m);

    for (let i = 0; i < m; i++) {
      qu[i] = nextInt();
      qv[i] = nextInt();
      qk[i] = nextInt();
      qOrder[i] = i;
    }

    eOrder.sort((i, j) => ew[i] - ew[j]);
    qOrder.sort((i, j) => qk[i] - qk[j]);

    const bit = new Int32Array(n + 2);
    function bitXor(i, val) {
      for (; i <= n; i += i & -i) bit[i] ^= val;
    }
    function bitQuery(i) {
      let res = 0;
      for (; i > 0; i -= i & -i) res ^= bit[i];
      return res;
    }

    let ei = 0;
    for (let qi = 0; qi < m; qi++) {
      const id = qOrder[qi];
      const k = qk[id];
      while (ei < n - 1 && ew[eOrder[ei]] <= k) {
        const eid = eOrder[ei++];
        const u = eu[eid];
        const v = ev[eid];
        const child = parent[v] === u ? v : u;
        const w = ew[eid];
        bitXor(tin[child], w);
        bitXor(tout[child] + 1, w);
      }
      ans[id] = bitQuery(tin[qu[id]]) ^ bitQuery(tin[qv[id]]);
    }

    for (let i = 0; i < m; i++) out.push(ans[i]);
  }
  console.log(out.join('\n'));
}

solve();
